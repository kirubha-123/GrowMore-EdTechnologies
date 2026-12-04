"use client";

import { useState, useMemo, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Download,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export interface FieldDef {
  name: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "select"
    | "boolean"
    | "number"
    | "date"
    | "json_array"
    | "image_upload"
    | "client_doc_upload";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

export interface AdminModuleConfig {
  table: string;
  title: string;
  subtitle: string;
  searchField: string;
  statusField?: string;
  statusOptions?: string[];
  allowCreate?: boolean;
  allowEdit?: boolean;
  allowDelete?: boolean;
  resumeField?: string;
  clientDocField?: string;
  columns: { key: string; label: string }[];
  fields: FieldDef[];
}

export function AdminModuleManager({
  config,
  records,
  onRefresh,
}: {
  config: AdminModuleConfig;
  records: Record<string, unknown>[];
  onRefresh: () => Promise<void>;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(
    null
  );
  const [isCreating, setIsCreating] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((row) => {
      const val = String(row[config.searchField] || "").toLowerCase();
      const matchesSearch = !q || val.includes(q);
      const matchesStatus =
        statusFilter === "ALL" ||
        !config.statusField ||
        String(row[config.statusField] || "") === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter, config.searchField, config.statusField]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  function openCreate() {
    const initial: Record<string, unknown> = {};
    config.fields.forEach((f) => {
      if (f.type === "boolean") initial[f.name] = true;
      else if (f.type === "number") initial[f.name] = 0;
      else if (f.type === "json_array") initial[f.name] = "";
      else if (f.type === "select" && f.options?.length)
        initial[f.name] = f.options[0];
      else initial[f.name] = "";
    });
    setFormValues(initial);
    setEditingItem(null);
    setIsCreating(true);
  }

  function openEdit(item: Record<string, unknown>) {
    const initial: Record<string, unknown> = { ...item };
    config.fields.forEach((f) => {
      if (f.type === "json_array" && Array.isArray(item[f.name])) {
        initial[f.name] = (item[f.name] as string[]).join(", ");
      }
    });
    setFormValues(initial);
    setEditingItem(item);
    setIsCreating(false);
  }

  async function handleFileUpload(
    file: File,
    fieldName: string,
    bucket: "public-assets" | "client-documents"
  ) {
    if (bucket === "client-documents" && !formValues.client_id) {
      toast.error("Please enter the Client UUID before uploading a confidential document.");
      return;
    }
    setUploadingField(fieldName);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", bucket);
      if (bucket === "client-documents" && formValues.client_id) {
        fd.append("folder", String(formValues.client_id));
      }

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Upload failed");
        return;
      }
      setFormValues((prev) => ({
        ...prev,
        [fieldName]: bucket === "public-assets" ? data.publicUrl : data.path,
      }));
      toast.success("File uploaded successfully.");
    } catch {
      toast.error("Upload failed.");
    } finally {
      setUploadingField(null);
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      config.fields.forEach((f) => {
        const raw = formValues[f.name];
        if (f.type === "json_array") {
          payload[f.name] = String(raw || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (f.type === "number") {
          payload[f.name] = Number(raw || 0);
        } else if (f.type === "boolean") {
          payload[f.name] = Boolean(raw);
        } else {
          payload[f.name] = raw === "" ? null : raw;
        }
      });

      const method = isCreating ? "POST" : "PATCH";
      const body = isCreating
        ? { table: config.table, payload }
        : { table: config.table, id: editingItem?.id, payload };

      const res = await fetch("/api/admin/crud", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save record.");
        return;
      }
      toast.success(isCreating ? "Record created." : "Record updated.");
      setIsCreating(false);
      setEditingItem(null);
      await onRefresh();
    } catch {
      toast.error("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(item: Record<string, unknown>) {
    try {
      const res = await fetch("/api/admin/crud", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: config.table,
          id: item.id,
          payload: { is_published: !item.is_published },
        }),
      });
      if (!res.ok) {
        toast.error("Failed to update publish status.");
        return;
      }
      toast.success(
        item.is_published ? "Unpublished successfully." : "Published successfully."
      );
      await onRefresh();
    } catch {
      toast.error("Error updating status.");
    }
  }

  async function confirmDelete() {
    if (!deleteTargetId) return;
    try {
      const res = await fetch(
        `/api/admin/crud?table=${encodeURIComponent(config.table)}&id=${encodeURIComponent(deleteTargetId)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        toast.error("Failed to delete record.");
        return;
      }
      toast.success("Record deleted.");
      setDeleteTargetId(null);
      await onRefresh();
    } catch {
      toast.error("Error deleting record.");
    }
  }

  async function handleSignedDownload(bucket: string, path: string) {
    try {
      const res = await fetch(
        `/api/admin/crud?bucket=${encodeURIComponent(bucket)}&signedPath=${encodeURIComponent(path)}`
      );
      const data = await res.json();
      if (!res.ok || !data.signedUrl) {
        toast.error("Unable to generate download link.");
        return;
      }
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch {
      toast.error("Error downloading file.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">{config.title}</h2>
          <p className="text-sm text-[var(--text-secondary)]">{config.subtitle}</p>
        </div>
        {config.allowCreate !== false && (
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add New
          </Button>
        )}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${config.title.toLowerCase()}...`}
            className="h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] pr-4 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        {config.statusField && config.statusOptions && (
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            {config.statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-secondary)] uppercase">
            <tr>
              {config.columns.map((col) => (
                <th key={col.key} className="px-4 py-3">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-color)]">
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={config.columns.length + 1}
                  className="px-4 py-10 text-center text-sm text-[var(--text-secondary)]"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              paginated.map((row) => (
                <tr key={String(row.id)} className="hover:bg-[var(--bg-subtle)]/70">
                  {config.columns.map((col) => {
                    const val = row[col.key];
                    if (col.key === "is_published") {
                      return (
                        <td key={col.key} className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleTogglePublish(row)}
                            className="cursor-pointer"
                            title="Toggle Publish Status"
                          >
                            {val ? (
                              <Badge variant="success">
                                <CheckCircle2 className="h-3 w-3" /> Published
                              </Badge>
                            ) : (
                              <Badge variant="default">
                                <XCircle className="h-3 w-3" /> Draft
                              </Badge>
                            )}
                          </button>
                        </td>
                      );
                    }
                    if (col.key === "status") {
                      return (
                        <td key={col.key} className="px-4 py-3">
                          <Badge variant="blue">{String(val || "-")}</Badge>
                        </td>
                      );
                    }
                    return (
                      <td
                        key={col.key}
                        className="max-w-xs truncate px-4 py-3 font-medium text-[var(--text-primary)]"
                      >
                        {String(val ?? "-")}
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {config.resumeField && row[config.resumeField] ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleSignedDownload(
                              "resumes",
                              String(row[config.resumeField!])
                            )
                          }
                          title="Download Resume"
                          className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      ) : null}
                      {config.clientDocField && row[config.clientDocField] ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleSignedDownload(
                              "client-documents",
                              String(row[config.clientDocField!])
                            )
                          }
                          title="Download Document"
                          className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      ) : null}
                      {config.allowEdit !== false && (
                        <button
                          type="button"
                          onClick={() => openEdit(row)}
                          title="Edit"
                          className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                      {config.allowDelete !== false && (
                        <button
                          type="button"
                          onClick={() => setDeleteTargetId(String(row.id))}
                          title="Delete"
                          className="rounded-lg border border-red-500/30 p-1.5 text-red-500 hover:bg-red-500/10 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span>
            Page {page} of {totalPages} ({filtered.length} records)
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {(isCreating || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {isCreating ? `Create ${config.title}` : `Edit ${config.title}`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingItem(null);
                }}
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {config.fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase">
                    {field.label}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      rows={3}
                      required={field.required}
                      value={String(formValues[field.name] ?? "")}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] p-2.5 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
                    />
                  ) : field.type === "select" ? (
                    <select
                      required={field.required}
                      value={String(formValues[field.name] ?? "")}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "boolean" ? (
                    <label className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--text-primary)]">
                      <input
                        type="checkbox"
                        checked={Boolean(formValues[field.name])}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.checked,
                          }))
                        }
                      />
                      Enabled
                    </label>
                  ) : field.type === "image_upload" ||
                    field.type === "client_doc_upload" ? (
                    <div className="mt-1 space-y-2">
                      <input
                        type="text"
                        value={String(formValues[field.name] ?? "")}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        placeholder="Paste URL/path or upload below"
                        className="h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)]"
                      />
                      <input
                        type="file"
                        disabled={uploadingField === field.name}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileUpload(
                              file,
                              field.name,
                              field.type === "image_upload"
                                ? "public-assets"
                                : "client-documents"
                            );
                          }
                        }}
                        className="text-xs text-[var(--text-secondary)]"
                      />
                    </div>
                  ) : (
                    <input
                      type={
                        field.type === "number"
                          ? "number"
                          : field.type === "date"
                            ? "date"
                            : "text"
                      }
                      required={field.required}
                      placeholder={field.placeholder}
                      value={String(formValues[field.name] ?? "")}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
                    />
                  )}
                </div>
              ))}

              <div className="flex justify-end gap-3 border-t border-[var(--border-color)] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingItem(null);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" isLoading={saving}>
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-xl">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Confirm Deletion
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Are you sure you want to permanently delete this record? This
              action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setDeleteTargetId(null)}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

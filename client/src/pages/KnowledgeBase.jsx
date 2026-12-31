
import { useEffect, useState } from "react";
import {
  BookOpen,
  Upload,
  FileText,
  Trash2,
  RefreshCw,
  Search,
  CheckCircle2,
  Clock3,
  XCircle,
  HardDrive,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import knowledgeService from "../services/knowledgeService";

const formatFileSize = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

function KnowledgeBase() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await knowledgeService.getAllKnowledge();
      setDocuments(data.documents || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load knowledge documents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!title.trim() || !file) {
      setError("Please provide a title and select a PDF file.");
      return;
    }

    if (file.type !== "application/pdf" || !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Only PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("PDF file must be smaller than 5 MB.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("file", file);

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      await knowledgeService.uploadKnowledge(formData);

      setTitle("");
      setDescription("");
      setFile(null);

      const fileInput = document.getElementById("knowledge-file");
      if (fileInput) fileInput.value = "";

      setSuccess("Document uploaded successfully.");
      await fetchDocuments();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to upload document."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (documentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(documentId);
      setError("");
      setSuccess("");

      await knowledgeService.deleteKnowledge(documentId);

      setDocuments((previous) =>
        previous.filter((doc) => doc._id !== documentId)
      );

      setSuccess("Document deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete document."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredDocuments = documents.filter((doc) => {
    const keyword = search.toLowerCase();

    return (
      doc.title?.toLowerCase().includes(keyword) ||
      doc.fileName?.toLowerCase().includes(keyword) ||
      doc.description?.toLowerCase().includes(keyword)
    );
  });

  const completedCount = documents.filter(
    (doc) => doc.status === "completed"
  ).length;

  const processingCount = documents.filter(
    (doc) => doc.status === "processing"
  ).length;

  const failedCount = documents.filter(
    (doc) => doc.status === "failed"
  ).length;

  const handleSidebarNavigation = (page) => {
    if (page === "Overview") {
      window.location.href = "/dashboard";
    }

    if (page === "Conversations") {
      window.location.href = "/admin/conversations";
    }
  };

  const getStatus = (status) => {
    const config = {
      completed: {
        icon: CheckCircle2,
        className: "bg-green-100 text-green-700",
        label: "Completed",
      },
      processing: {
        icon: Clock3,
        className: "bg-yellow-100 text-yellow-700",
        label: "Processing",
      },
      failed: {
        icon: XCircle,
        className: "bg-red-100 text-red-700",
        label: "Failed",
      },
    };

    return config[status] || config.processing;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        activePage="Knowledge Base"
        onNavigate={handleSidebarNavigation}
      />

      <div className="lg:ml-64">
        <Topbar activePage="Knowledge Base" />

        <main className="p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Knowledge Base
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage company documents and AI knowledge sources.
              </p>
            </div>

            <button
              onClick={fetchDocuments}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Total Documents</span>
                <BookOpen className="text-blue-600" size={21} />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {documents.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Completed</span>
                <CheckCircle2 className="text-green-600" size={21} />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {completedCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Processing</span>
                <Clock3 className="text-yellow-600" size={21} />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {processingCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Failed</span>
                <XCircle className="text-red-600" size={21} />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {failedCount}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-1">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Upload size={22} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Upload Document
                  </h2>
                  <p className="text-xs text-slate-500">
                    Add a new PDF knowledge source
                  </p>
                </div>
              </div>

              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Document Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Company FAQ"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe this document..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    PDF File
                  </label>

                  <label
                    htmlFor="knowledge-file"
                    className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center hover:border-blue-400"
                  >
                    <FileText size={30} className="mb-2 text-blue-600" />
                    <span className="text-sm font-medium text-slate-700">
                      {file ? file.name : "Choose a PDF file"}
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      Maximum file size 5 MB
                    </span>
                  </label>

                  <input
                    id="knowledge-file"
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </div>

                {file && (
                  <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
                    <HardDrive size={15} />
                    {formatFileSize(file.size)}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={uploading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Upload size={17} />
                  {uploading ? "Uploading..." : "Upload Document"}
                </button>
              </form>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
              <div className="border-b border-slate-200 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      Knowledge Documents
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {filteredDocuments.length} documents found
                    </p>
                  </div>

                  <div className="relative">
                    <Search
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search documents..."
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-blue-500 sm:w-56"
                    />
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  Loading documents...
                </div>
              ) : filteredDocuments.length === 0 ? (
                <div className="p-10 text-center">
                  <BookOpen size={35} className="mx-auto mb-3 text-slate-300" />
                  <p className="font-medium text-slate-700">
                    No documents found
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Upload a PDF or change your search.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-4 font-medium">Document</th>
                        <th className="px-5 py-4 font-medium">Size</th>
                        <th className="px-5 py-4 font-medium">Status</th>
                        <th className="px-5 py-4 font-medium">Uploaded</th>
                        <th className="px-5 py-4 text-right font-medium">Action</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {filteredDocuments.map((doc) => {
                        const status = getStatus(doc.status);
                        const StatusIcon = status.icon;

                        return (
                          <tr key={doc._id} className="hover:bg-slate-50">
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-red-50 p-2 text-red-600">
                                  <FileText size={19} />
                                </div>
                                <div className="min-w-0">
                                  <p className="max-w-48 truncate text-sm font-semibold text-slate-800">
                                    {doc.title}
                                  </p>
                                  <p className="max-w-48 truncate text-xs text-slate-500">
                                    {doc.fileName}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                              {formatFileSize(doc.fileSize)}
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                              >
                                <StatusIcon size={13} />
                                {status.label}
                              </span>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                              {formatDate(doc.createdAt)}
                            </td>

                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleDelete(doc._id)}
                                disabled={deletingId === doc._id}
                                title="Delete document"
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                              >
                                <Trash2 size={17} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default KnowledgeBase;

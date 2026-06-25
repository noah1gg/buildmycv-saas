"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/providers/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getCVs, createCV, renameCV, deleteCV } from "@/lib/cv-storage";
import type { CV } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [cvs, setCvs] = useState<CV[]>([]);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
    setCvs(getCVs());
  }, []);

  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const [renameOpen, setRenameOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<CV | null>(null);
  const [renameTitle, setRenameTitle] = useState("");

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CV | null>(null);

  function loadCVs() {
    setCvs(getCVs());
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const cv = createCV(newTitle.trim());
    setNewTitle("");
    setCreateOpen(false);
    router.push(`/builder/${cv.id}`);
  }

  function handleRename(e: React.FormEvent) {
    e.preventDefault();
    if (!renameTarget || !renameTitle.trim()) return;
    renameCV(renameTarget.id, renameTitle.trim());
    setRenameOpen(false);
    setRenameTarget(null);
    setRenameTitle("");
    loadCVs();
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteCV(deleteTarget.id);
    setDeleteOpen(false);
    setDeleteTarget(null);
    loadCVs();
  }

  function openRename(cv: CV) {
    setRenameTarget(cv);
    setRenameTitle(cv.title);
    setRenameOpen(true);
  }

  function openDelete(cv: CV) {
    setDeleteTarget(cv);
    setDeleteOpen(true);
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  {t("dashboard.title")}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">&nbsp;</p>
              </div>
              <Button disabled className="gap-2 opacity-50">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                {t("dashboard.createNew")}
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {t("dashboard.title")}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {cvs.length > 0
                  ? `${cvs.length} CV${cvs.length > 1 ? "s" : ""}`
                  : "Get started by creating your first CV"}
              </p>
            </div>
            <Button onClick={() => setCreateOpen(true)} className="gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              {t("dashboard.createNew")}
            </Button>
          </div>

          {cvs.length === 0 ? (
            <Card className="overflow-hidden border-dashed">
              <CardContent className="flex flex-col items-center gap-6 py-20 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/5">
                  <svg
                    className="h-10 w-10 text-primary/40"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {t("dashboard.empty")}
                  </p>
                </div>
                <Button onClick={() => setCreateOpen(true)} className="gap-2">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  {t("dashboard.createNew")}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cvs.map((cv) => (
                <Card
                  key={cv.id}
                  variant="interactive"
                  className="group relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="p-5">
                    <div className="mb-1 flex items-start justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5 text-primary">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="mt-3 mb-4">
                      <h3 className="font-semibold truncate">{cv.title}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatDate(cv.updatedAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => router.push(`/builder/${cv.id}`)}
                        className="gap-1.5"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        {t("builder.edit")}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openRename(cv)}
                        className="gap-1.5"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        {t("dashboard.rename")}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => openDelete(cv)}
                        className="gap-1.5"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        {t("dashboard.delete")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {t("dashboard.createNew")}
          </span>
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              {t("dashboard.cancel")}
            </Button>
            <Button onClick={handleCreate}>{t("dashboard.create")}</Button>
          </>
        }
      >
        <form onSubmit={handleCreate}>
          <Input
            label={t("dashboard.cvTitle")}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={t("dashboard.cvTitlePlaceholder")}
            autoFocus
            required
          />
        </form>
      </Modal>

      <Modal
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        title={
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            {t("dashboard.rename")}
          </span>
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setRenameOpen(false)}>
              {t("dashboard.cancel")}
            </Button>
            <Button onClick={handleRename}>{t("dashboard.save")}</Button>
          </>
        }
      >
        <form onSubmit={handleRename}>
          <Input
            label={t("dashboard.cvTitle")}
            value={renameTitle}
            onChange={(e) => setRenameTitle(e.target.value)}
            autoFocus
            required
          />
        </form>
      </Modal>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title={
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            {t("dashboard.delete")}
          </span>
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              {t("dashboard.cancel")}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              {t("dashboard.confirm")}
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          {t("dashboard.deleteConfirm")}
        </p>
      </Modal>
    </div>
  );
}

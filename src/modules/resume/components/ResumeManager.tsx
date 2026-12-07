"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import MediaUploader from "@/modules/media/components/MediaUploader";
import {
  deleteEducationAction,
  deleteExperienceAction,
  deleteExpertiseAction,
  deleteSkillAction,
  deleteToolAction,
  saveEducationAction,
  saveExperienceAction,
  saveExpertiseAction,
  saveSkillAction,
  saveToolAction,
} from "@/modules/resume/actions";
import type {
  EducationItem,
  ExperienceItem,
  ExpertisePillarItem,
  SkillItem,
  ToolItem,
} from "@/modules/resume/types";

type TabKey = "experiences" | "educations" | "skills" | "tools" | "expertise";

interface ResumeManagerProps {
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skills: SkillItem[];
  tools: ToolItem[];
  expertisePillars: ExpertisePillarItem[];
}

export default function ResumeManager({
  experiences,
  educations,
  skills,
  tools,
  expertisePillars,
}: ResumeManagerProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("experiences");
  const [status, setStatus] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  const [expId, setExpId] = useState<string | undefined>();
  const [expRole, setExpRole] = useState("");
  const [expHomeRole, setExpHomeRole] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expPeriod, setExpPeriod] = useState("");
  const [expSummary, setExpSummary] = useState("");
  const [expHighlights, setExpHighlights] = useState("");
  const [expShowHome, setExpShowHome] = useState(false);
  const [expOrder, setExpOrder] = useState(experiences.length + 1);

  const [eduId, setEduId] = useState<string | undefined>();
  const [eduInst, setEduInst] = useState("");
  const [eduHomeInst, setEduHomeInst] = useState("");
  const [eduMajor, setEduMajor] = useState("");
  const [eduHomeMajor, setEduHomeMajor] = useState("");
  const [eduPeriod, setEduPeriod] = useState("");
  const [eduDesc, setEduDesc] = useState("");
  const [eduShowHome, setEduShowHome] = useState(true);
  const [eduOrder, setEduOrder] = useState(educations.length + 1);

  const [skillId, setSkillId] = useState<string | undefined>();
  const [skillDesc, setSkillDesc] = useState("");
  const [skillOrder, setSkillOrder] = useState(skills.length + 1);

  const [toolId, setToolId] = useState<string | undefined>();
  const [toolName, setToolName] = useState("");
  const [toolIcon, setToolIcon] = useState("");
  const [toolShowHome, setToolShowHome] = useState(false);
  const [toolOrder, setToolOrder] = useState(tools.length + 1);

  const [pillarId, setPillarId] = useState<string | undefined>();
  const [pillarIcon, setPillarIcon] = useState("bi-shield-shaded");
  const [pillarTitle, setPillarTitle] = useState("");
  const [pillarDesc, setPillarDesc] = useState("");
  const [pillarTags, setPillarTags] = useState("");
  const [pillarOrder, setPillarOrder] = useState(expertisePillars.length + 1);

  const notify = (ok: boolean, successText: string, errorText?: string) => {
    setStatus(
      ok
        ? { type: "success", text: successText }
        : { type: "danger", text: errorText ?? "Terjadi kesalahan." }
    );
    if (ok) router.refresh();
  };

  const resetExp = () => {
    setExpId(undefined);
    setExpRole("");
    setExpHomeRole("");
    setExpCompany("");
    setExpPeriod("");
    setExpSummary("");
    setExpHighlights("");
    setExpShowHome(false);
    setExpOrder(experiences.length + 1);
  };

  const editExp = (item: ExperienceItem) => {
    setExpId(item.id);
    setExpRole(item.role);
    setExpHomeRole(item.home_role ?? "");
    setExpCompany(item.company);
    setExpPeriod(item.period);
    setExpSummary(item.short_summary);
    setExpHighlights(item.highlights.join("\n"));
    setExpShowHome(item.show_on_home);
    setExpOrder(item.sort_order);
  };

  const submitExp = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const res = await saveExperienceAction({
      id: expId,
      role: expRole,
      home_role: expHomeRole || null,
      company: expCompany,
      period: expPeriod,
      short_summary: expSummary,
      highlights: expHighlights
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      show_on_home: expShowHome,
      sort_order: Number(expOrder) || 0,
    });
    setBusy(false);
    notify(res.ok, "Experience disimpan.", res.error);
    if (res.ok) resetExp();
  };

  const resetEdu = () => {
    setEduId(undefined);
    setEduInst("");
    setEduHomeInst("");
    setEduMajor("");
    setEduHomeMajor("");
    setEduPeriod("");
    setEduDesc("");
    setEduShowHome(true);
    setEduOrder(educations.length + 1);
  };

  const editEdu = (item: EducationItem) => {
    setEduId(item.id);
    setEduInst(item.institution);
    setEduHomeInst(item.home_institution ?? "");
    setEduMajor(item.major);
    setEduHomeMajor(item.home_major ?? "");
    setEduPeriod(item.period);
    setEduDesc(item.description);
    setEduShowHome(item.show_on_home);
    setEduOrder(item.sort_order);
  };

  const submitEdu = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const res = await saveEducationAction({
      id: eduId,
      institution: eduInst,
      home_institution: eduHomeInst || null,
      major: eduMajor,
      home_major: eduHomeMajor || null,
      period: eduPeriod,
      description: eduDesc,
      show_on_home: eduShowHome,
      sort_order: Number(eduOrder) || 0,
    });
    setBusy(false);
    notify(res.ok, "Education disimpan.", res.error);
    if (res.ok) resetEdu();
  };

  const resetSkill = () => {
    setSkillId(undefined);
    setSkillDesc("");
    setSkillOrder(skills.length + 1);
  };

  const submitSkill = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const res = await saveSkillAction({
      id: skillId,
      description: skillDesc,
      sort_order: Number(skillOrder) || 0,
    });
    setBusy(false);
    notify(res.ok, "Skill disimpan.", res.error);
    if (res.ok) resetSkill();
  };

  const resetTool = () => {
    setToolId(undefined);
    setToolName("");
    setToolIcon("");
    setToolShowHome(false);
    setToolOrder(tools.length + 1);
  };

  const editTool = (item: ToolItem) => {
    setToolId(item.id);
    setToolName(item.name);
    setToolIcon(item.icon_url);
    setToolShowHome(item.show_on_home);
    setToolOrder(item.sort_order);
  };

  const submitTool = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const res = await saveToolAction({
      id: toolId,
      name: toolName,
      icon_url: toolIcon,
      show_on_home: toolShowHome,
      sort_order: Number(toolOrder) || 0,
    });
    setBusy(false);
    notify(res.ok, "Tool disimpan.", res.error);
    if (res.ok) resetTool();
  };

  const resetPillar = () => {
    setPillarId(undefined);
    setPillarIcon("bi-shield-shaded");
    setPillarTitle("");
    setPillarDesc("");
    setPillarTags("");
    setPillarOrder(expertisePillars.length + 1);
  };

  const editPillar = (item: ExpertisePillarItem) => {
    setPillarId(item.id);
    setPillarIcon(item.icon);
    setPillarTitle(item.title);
    setPillarDesc(item.description);
    setPillarTags(item.tags.join(", "));
    setPillarOrder(item.sort_order);
  };

  const submitPillar = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const res = await saveExpertiseAction({
      id: pillarId,
      icon: pillarIcon.trim() || "bi-shield-shaded",
      title: pillarTitle.trim(),
      description: pillarDesc.trim(),
      tags: pillarTags
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      sort_order: Number(pillarOrder) || 0,
    });
    setBusy(false);
    notify(res.ok, "Pilar keahlian disimpan.", res.error);
    if (res.ok) resetPillar();
  };

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {(
          [
            ["experiences", `Experiences (${experiences.length})`],
            ["educations", `Educations (${educations.length})`],
            ["skills", `Core Skills (${skills.length})`],
            ["tools", `Tools (${tools.length})`],
            ["expertise", `Core Expertise (${expertisePillars.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`btn btn-sm ${
              tab === key
                ? "btn-info text-dark fw-semibold"
                : "btn-outline-secondary text-light"
            }`}
            onClick={() => {
              setTab(key);
              setStatus(null);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {status && (
        <div className={`alert alert-${status.type} py-2 small`}>
          {status.text}
        </div>
      )}

      {tab === "experiences" && (
        <div className="row g-4">
          <div className="col-lg-5">
            <form onSubmit={submitExp} className="admin-card">
              <h5 className="text-white mb-3">
                {expId ? "Edit Experience" : "Tambah Experience"}
              </h5>
              <div className="mb-2">
                <label className="form-label">Role (About)</label>
                <input
                  className="form-control"
                  value={expRole}
                  onChange={(e) => setExpRole(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">
                  Role Singkat (Home, opsional)
                </label>
                <input
                  className="form-control"
                  value={expHomeRole}
                  onChange={(e) => setExpHomeRole(e.target.value)}
                />
              </div>
              <div className="row g-2 mb-2">
                <div className="col-7">
                  <label className="form-label">Perusahaan</label>
                  <input
                    className="form-control"
                    value={expCompany}
                    onChange={(e) => setExpCompany(e.target.value)}
                    required
                  />
                </div>
                <div className="col-5">
                  <label className="form-label">Periode</label>
                  <input
                    className="form-control"
                    value={expPeriod}
                    onChange={(e) => setExpPeriod(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="mb-2">
                <label className="form-label">Ringkasan Singkat (Home)</label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={expSummary}
                  onChange={(e) => setExpSummary(e.target.value)}
                />
              </div>
              <div className="mb-2">
                <label className="form-label">
                  Highlights / Bullet Points (1 baris = 1 poin)
                </label>
                <textarea
                  className="form-control"
                  rows={5}
                  value={expHighlights}
                  onChange={(e) => setExpHighlights(e.target.value)}
                />
              </div>
              <div className="row g-2 align-items-center mb-3">
                <div className="col-5">
                  <label className="form-label">Urutan</label>
                  <input
                    type="number"
                    className="form-control"
                    value={expOrder}
                    onChange={(e) => setExpOrder(Number(e.target.value))}
                  />
                </div>
                <div className="col-7 pt-4">
                  <div className="form-check">
                    <input
                      id="expShowHome"
                      type="checkbox"
                      className="form-check-input"
                      checked={expShowHome}
                      onChange={(e) => setExpShowHome(e.target.checked)}
                    />
                    <label
                      className="form-check-label small"
                      htmlFor="expShowHome"
                    >
                      Tampilkan di Home
                    </label>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button className="admin-btn-primary" disabled={busy}>
                  {expId ? "Update" : "Tambah"}
                </button>
                {expId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetExp}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {experiences.map((item) => (
                <div className="admin-card" key={item.id}>
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                      <h6 className="text-white mb-1">{item.role}</h6>
                      <div className="small text-info">
                        {item.period} · {item.company}
                      </div>
                      <div className="small text-secondary mt-1">
                        Urutan: {item.sort_order}{" "}
                        {item.show_on_home && (
                          <span className="badge bg-info text-dark ms-1">
                            Home
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        onClick={() => editExp(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          if (!confirm(`Hapus "${item.role}"?`)) return;
                          const res = await deleteExperienceAction(item.id);
                          notify(res.ok, "Experience dihapus.", res.error);
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "educations" && (
        <div className="row g-4">
          <div className="col-lg-5">
            <form onSubmit={submitEdu} className="admin-card">
              <h5 className="text-white mb-3">
                {eduId ? "Edit Education" : "Tambah Education"}
              </h5>
              <div className="mb-2">
                <label className="form-label">Institusi (About)</label>
                <input
                  className="form-control"
                  value={eduInst}
                  onChange={(e) => setEduInst(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">
                  Institusi Singkat (Home, opsional)
                </label>
                <input
                  className="form-control"
                  value={eduHomeInst}
                  onChange={(e) => setEduHomeInst(e.target.value)}
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Jurusan (About)</label>
                <input
                  className="form-control"
                  value={eduMajor}
                  onChange={(e) => setEduMajor(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">
                  Jurusan Singkat (Home, opsional)
                </label>
                <input
                  className="form-control"
                  value={eduHomeMajor}
                  onChange={(e) => setEduHomeMajor(e.target.value)}
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Periode</label>
                <input
                  className="form-control"
                  value={eduPeriod}
                  onChange={(e) => setEduPeriod(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Deskripsi</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={eduDesc}
                  onChange={(e) => setEduDesc(e.target.value)}
                />
              </div>
              <div className="row g-2 align-items-center mb-3">
                <div className="col-5">
                  <label className="form-label">Urutan</label>
                  <input
                    type="number"
                    className="form-control"
                    value={eduOrder}
                    onChange={(e) => setEduOrder(Number(e.target.value))}
                  />
                </div>
                <div className="col-7 pt-4">
                  <div className="form-check">
                    <input
                      id="eduShowHome"
                      type="checkbox"
                      className="form-check-input"
                      checked={eduShowHome}
                      onChange={(e) => setEduShowHome(e.target.checked)}
                    />
                    <label
                      className="form-check-label small"
                      htmlFor="eduShowHome"
                    >
                      Tampilkan di Home
                    </label>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button className="admin-btn-primary" disabled={busy}>
                  {eduId ? "Update" : "Tambah"}
                </button>
                {eduId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetEdu}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {educations.map((item) => (
                <div className="admin-card" key={item.id}>
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                      <h6 className="text-white mb-1">{item.institution}</h6>
                      <div className="small text-info">
                        {item.period} · {item.major}
                      </div>
                      <div className="small text-secondary mt-1">
                        Urutan: {item.sort_order}{" "}
                        {item.show_on_home && (
                          <span className="badge bg-info text-dark ms-1">
                            Home
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        onClick={() => editEdu(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          if (!confirm(`Hapus "${item.institution}"?`)) return;
                          const res = await deleteEducationAction(item.id);
                          notify(res.ok, "Education dihapus.", res.error);
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "skills" && (
        <div className="row g-4">
          <div className="col-lg-5">
            <form onSubmit={submitSkill} className="admin-card">
              <h5 className="text-white mb-3">
                {skillId ? "Edit Skill" : "Tambah Core Skill"}
              </h5>
              <div className="mb-2">
                <label className="form-label">Deskripsi Skill</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={skillDesc}
                  onChange={(e) => setSkillDesc(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Urutan</label>
                <input
                  type="number"
                  className="form-control"
                  value={skillOrder}
                  onChange={(e) => setSkillOrder(Number(e.target.value))}
                />
              </div>
              <div className="d-flex gap-2">
                <button className="admin-btn-primary" disabled={busy}>
                  {skillId ? "Update" : "Tambah"}
                </button>
                {skillId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetSkill}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-2">
              {skills.map((item) => (
                <div
                  className="admin-card py-3 d-flex justify-content-between align-items-center gap-3"
                  key={item.id}
                >
                  <div>
                    <span className="badge bg-secondary me-2">
                      #{item.sort_order}
                    </span>
                    <span className="text-light small">{item.description}</span>
                  </div>
                  <div className="d-flex gap-2 flex-shrink-0">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-info"
                      onClick={() => {
                        setSkillId(item.id);
                        setSkillDesc(item.description);
                        setSkillOrder(item.sort_order);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={async () => {
                        if (!confirm("Hapus skill ini?")) return;
                        const res = await deleteSkillAction(item.id);
                        notify(res.ok, "Skill dihapus.", res.error);
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "tools" && (
        <div className="row g-4">
          <div className="col-lg-5">
            <form onSubmit={submitTool} className="admin-card">
              <h5 className="text-white mb-3">
                {toolId ? "Edit Tool" : "Tambah Tool"}
              </h5>
              <div className="mb-2">
                <label className="form-label">Nama Tool</label>
                <input
                  className="form-control"
                  value={toolName}
                  onChange={(e) => setToolName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Icon URL</label>
                <div className="d-flex gap-2 align-items-start">
                  <input
                    className="form-control"
                    value={toolIcon}
                    onChange={(e) => setToolIcon(e.target.value)}
                    required
                  />
                  <MediaUploader
                    folder="tools"
                    label="Upload"
                    previousUrl={toolIcon}
                    onUploaded={(url) => setToolIcon(url)}
                  />
                </div>
              </div>
              <div className="row g-2 align-items-center mb-3">
                <div className="col-5">
                  <label className="form-label">Urutan</label>
                  <input
                    type="number"
                    className="form-control"
                    value={toolOrder}
                    onChange={(e) => setToolOrder(Number(e.target.value))}
                  />
                </div>
                <div className="col-7 pt-4">
                  <div className="form-check">
                    <input
                      id="toolShowHome"
                      type="checkbox"
                      className="form-check-input"
                      checked={toolShowHome}
                      onChange={(e) => setToolShowHome(e.target.checked)}
                    />
                    <label
                      className="form-check-label small"
                      htmlFor="toolShowHome"
                    >
                      Tampilkan Badge di Home
                    </label>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button className="admin-btn-primary" disabled={busy}>
                  {toolId ? "Update" : "Tambah"}
                </button>
                {toolId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetTool}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>
          <div className="col-lg-7">
            <div className="row g-3">
              {tools.map((item) => (
                <div className="col-sm-6" key={item.id}>
                  <div className="admin-card py-3 d-flex align-items-center justify-content-between gap-2">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={item.icon_url}
                        alt={item.name}
                        style={{ width: 32, height: 32, objectFit: "contain" }}
                      />
                      <div>
                        <div className="text-white fw-semibold small">
                          {item.name}
                        </div>
                        <div
                          className="text-secondary"
                          style={{ fontSize: "0.75rem" }}
                        >
                          #{item.sort_order}{" "}
                          {item.show_on_home && (
                            <span className="badge bg-info text-dark ms-1">
                              Home
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="d-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        onClick={() => editTool(item)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          if (!confirm(`Hapus tool "${item.name}"?`)) return;
                          const res = await deleteToolAction(
                            item.id,
                            item.icon_url
                          );
                          notify(res.ok, "Tool dihapus.", res.error);
                        }}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "expertise" && (
        <div className="row g-4">
          <div className="col-lg-5">
            <form onSubmit={submitPillar} className="admin-card">
              <h5 className="text-white mb-3">
                {pillarId ? "Edit Pilar Keahlian" : "Tambah Pilar Keahlian"}
              </h5>
              <div className="row g-2 mb-2">
                <div className="col-8">
                  <label className="form-label">Judul Pilar</label>
                  <input
                    className="form-control"
                    placeholder="mis. Network Engineering"
                    value={pillarTitle}
                    onChange={(e) => setPillarTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Urutan</label>
                  <input
                    type="number"
                    className="form-control"
                    value={pillarOrder}
                    onChange={(e) => setPillarOrder(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="mb-2">
                <label className="form-label">Bootstrap Icon Class</label>
                <input
                  className="form-control"
                  placeholder="bi-diagram-3"
                  value={pillarIcon}
                  onChange={(e) => setPillarIcon(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Deskripsi Singkat</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={pillarDesc}
                  onChange={(e) => setPillarDesc(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Tags (pisahkan koma)</label>
                <input
                  className="form-control"
                  placeholder="Cisco, Mikrotik, VPN, Firewall"
                  value={pillarTags}
                  onChange={(e) => setPillarTags(e.target.value)}
                />
              </div>
              <div className="d-flex gap-2">
                <button className="admin-btn-primary" disabled={busy}>
                  {pillarId ? "Update" : "Tambah"}
                </button>
                {pillarId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetPillar}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {expertisePillars.map((item) => (
                <div className="admin-card" key={item.id}>
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                      <h6 className="text-white mb-1">
                        <i className={`bi ${item.icon} text-info me-2`}></i>
                        {item.title}
                      </h6>
                      <p className="small text-secondary mb-2">
                        {item.description}
                      </p>
                      <div className="d-flex flex-wrap gap-1">
                        <span className="badge bg-secondary">
                          #{item.sort_order}
                        </span>
                        {item.tags.map((t) => (
                          <span key={t} className="badge bg-dark border border-secondary">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="d-flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        onClick={() => editPillar(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          if (!confirm(`Hapus pilar "${item.title}"?`)) return;
                          const res = await deleteExpertiseAction(item.id);
                          notify(res.ok, "Pilar keahlian dihapus.", res.error);
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Send, RotateCcw, AlertCircle } from 'lucide-react';
import { SCHOOL_BRANCHES, SCHOOL_INFO } from '../data/school';
import { api } from '../lib/api';

const GRADE_OPTIONS = [
  'Foundational Wing (Nursery • L.K.G. • U.K.G.)',
  'Primary Wing (Classes I – V)',
  'Middle School (Classes VI – VIII)',
  'Senior & Higher Wing (Classes IX – XII)',
];

const BRANCH_OPTIONS = SCHOOL_BRANCHES.map((b) => b.optionValue);

export function AdmissionFormFields({
  defaultGrade,
  defaultBranch,
  compact = false,
  settings,
}) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(defaultGrade || GRADE_OPTIONS[0]);
  const [branch, setBranch] = useState(defaultBranch || BRANCH_OPTIONS[0]);
  const [village, setVillage] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToDb, setSavedToDb] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const schoolEmail = settings?.email || SCHOOL_INFO.email;

  useEffect(() => {
    if (defaultGrade) {
      setGrade(defaultGrade);
    }
  }, [defaultGrade]);

  useEffect(() => {
    if (defaultBranch) {
      setBranch(defaultBranch);
    }
  }, [defaultBranch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      await api.submitInquiry({
        studentName,
        parentName,
        phone,
        grade,
        branch,
        village,
        notes,
      });
      setSavedToDb(true);
      setSubmitted(true);
    } catch (err) {
      // Allow graceful email fallback if backend server is offline
      setSavedToDb(false);
      setErrorMsg(
        err.message || 'Backend unavailable right now; you can still send via email below.'
      );
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Admission Inquiry: ${studentName || 'New Student'} (${grade})`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Student Name: ${studentName}`,
      `Parent / Guardian Name: ${parentName}`,
      `Phone Number: ${phone}`,
      `Branch: ${branch}`,
      `Grade / Wing Applying For: ${grade}`,
      `Village / Area: ${village || 'Not specified'}`,
      `Message: ${notes || 'Requesting admission & fee details.'}`,
    ].join('\n')
  );

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl border p-6 text-center ${
          savedToDb
            ? 'border-academy-emerald/25 bg-emerald-50/75'
            : 'border-amber-300 bg-amber-50/80'
        }`}
      >
        <div
          className={`mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full text-white ${
            savedToDb ? 'bg-academy-emerald' : 'bg-amber-600'
          }`}
        >
          {savedToDb ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <AlertCircle className="h-6 w-6" />
          )}
        </div>
        <h4 className="mt-4 font-display text-2xl font-bold text-academy-indigo">
          {savedToDb
            ? `Inquiry Saved for ${studentName}`
            : `Inquiry Ready for ${studentName}`}
        </h4>
        <p className="mt-2 text-sm text-academy-slate">
          {savedToDb ? (
            <>
              Your admission inquiry has been recorded in M.S. Academy&apos;s database and
              is visible in the Admin Panel. Our office will reach out shortly.
            </>
          ) : (
            <>
              {errorMsg} Click below to send directly to{' '}
              <span className="font-semibold text-academy-indigo">{schoolEmail}</span>.
            </>
          )}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${schoolEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 rounded-full bg-academy-indigo px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-academy-indigoSoft"
          >
            <Mail className="h-4 w-4 text-academy-gold" />
            Also Send via Email
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStudentName('');
              setParentName('');
              setPhone('');
              setVillage('');
              setNotes('');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-academy-indigo/20 bg-white px-4 py-2.5 text-sm font-semibold text-academy-indigo hover:bg-academy-parchment"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Inquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3.5' : 'space-y-4'}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="student-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Student Name *
          </label>
          <input
            id="student-name"
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Aarav Verma"
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          />
        </div>
        <div>
          <label
            htmlFor="parent-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Parent / Guardian *
          </label>
          <input
            id="parent-name"
            type="text"
            required
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="e.g. Rajesh Verma"
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone-number"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Mobile Number *
          </label>
          <input
            id="phone-number"
            type="tel"
            required
            pattern="[0-9+\s-]{10,15}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          />
        </div>
        <div>
          <label
            htmlFor="village-area"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Village / Locality
          </label>
          <input
            id="village-area"
            type="text"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            placeholder="Khukhundu / Musaila Khurd"
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="branch-select"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Select Branch *
          </label>
          <select
            id="branch-select"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          >
            {BRANCH_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="grade-wing"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
          >
            Class / Wing Applying For *
          </label>
          <select
            id="grade-wing"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
          >
            {GRADE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiry-notes"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
        >
          Transport or Academic Questions
        </label>
        <textarea
          id="inquiry-notes"
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ask about admission dates, school van route, or campus visit..."
          className="w-full rounded-xl border border-academy-slateLight bg-white px-3.5 py-2.5 text-sm text-academy-ink outline-none transition focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
        />
      </div>

      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-academy-indigo px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-academy-indigoSoft disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-academy-gold" />
        {submitting ? 'Submitting Inquiry...' : 'Submit Admission Inquiry'}
      </motion.button>
    </form>
  );
}

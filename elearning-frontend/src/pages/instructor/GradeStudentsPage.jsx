import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { enrollmentService } from '../../services/enrollmentService';
import { gradeService } from '../../services/gradeService';
import { courseService } from '../../services/courseService';
import { getLetterGrade, getGradeClass } from '../../utils/helpers';

export default function GradeStudentsPage() {
  const { id } = useParams();
  const [students, setStudents] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState({});
  const [msgs, setMsgs] = useState({});
  const [gradeInputs, setGradeInputs] = useState({});

  useEffect(() => {
    Promise.all([
      enrollmentService.getCourseEnrollments(id),
      courseService.getById(id),
    ]).then(([enrRes, cRes]) => {
      setStudents(enrRes.data);
      setCourse(cRes.data);
      const inputs = {};
      enrRes.data.forEach(s => {
        inputs[s.id] = { grade: s.grade ?? '', isCompleted: s.isCompleted };
      });
      setGradeInputs(inputs);
    }).catch(() => setError('Failed to load students.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleInputChange = (enrollmentId, field, value) => {
    setGradeInputs(prev => ({
      ...prev,
      [enrollmentId]: { ...prev[enrollmentId], [field]: value }
    }));
  };

  const handleSave = async (enrollmentId) => {
    const input = gradeInputs[enrollmentId];
    const grade = parseInt(input.grade);
    if (isNaN(grade) || grade < 0 || grade > 100) {
      setMsgs(prev => ({ ...prev, [enrollmentId]: { type: 'error', text: 'Grade must be 0–100.' } }));
      return;
    }
    setSaving(prev => ({ ...prev, [enrollmentId]: true }));
    setMsgs(prev => ({ ...prev, [enrollmentId]: null }));
    try {
      await gradeService.updateGrade(enrollmentId, { grade, isCompleted: input.isCompleted });
      setMsgs(prev => ({ ...prev, [enrollmentId]: { type: 'success', text: '✅ Saved' } }));
      setStudents(prev => prev.map(s =>
        s.id === enrollmentId ? { ...s, grade, isCompleted: input.isCompleted } : s
      ));
    } catch (err) {
      setMsgs(prev => ({ ...prev, [enrollmentId]: { type: 'error', text: err.response?.data?.message || 'Failed to save.' } }));
    } finally {
      setSaving(prev => ({ ...prev, [enrollmentId]: false }));
    }
  };

  return (
    <DashboardLayout title="Grade Students">
      <div className="page-header-row">
        <div>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>
            <Link to="/instructor/courses">My Courses</Link> › <Link to={`/instructor/courses/${id}/students`}>Students</Link> › Grades
          </div>
          <h1 className="page-title">{course?.title || 'Grade Students'}</h1>
          <p className="page-subtitle">Assign numeric grades (0–100) to each student</p>
        </div>
      </div>

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && students.length === 0 && (
        <EmptyState icon="📊" title="No students to grade" desc="No students have enrolled in this course yet." />
      )}

      {!loading && !error && students.length > 0 && (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Current</th>
                  <th style={{ width: 130 }}>New Grade (0–100)</th>
                  <th>Completed</th>
                  <th>Letter</th>
                  <th style={{ width: 120 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => {
                  const input = gradeInputs[s.id] || {};
                  const previewLetter = input.grade !== '' ? getLetterGrade(parseInt(input.grade)) : '—';
                  const msg = msgs[s.id];
                  return (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 600 }}>👤 {s.studentName}</td>
                      <td>
                        {s.grade !== null && s.grade !== undefined
                          ? <span className={`font-semibold ${getGradeClass(getLetterGrade(s.grade))}`}>
                              {s.grade}/100
                            </span>
                          : <span style={{ color: '#94a3b8' }}>—</span>}
                      </td>
                      <td>
                        <input
                          type="number" min={0} max={100}
                          className="form-input"
                          style={{ width: '100%', padding: '6px 10px' }}
                          value={input.grade}
                          onChange={e => handleInputChange(s.id, 'grade', e.target.value)}
                        />
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <input type="checkbox" checked={!!input.isCompleted}
                          onChange={e => handleInputChange(s.id, 'isCompleted', e.target.checked)}
                          style={{ width: 16, height: 16, cursor: 'pointer' }}
                        />
                      </td>
                      <td>
                        <span className={`font-semibold ${getGradeClass(previewLetter)}`}>
                          {previewLetter}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <button className="btn btn-success btn-sm" disabled={!!saving[s.id]}
                            onClick={() => handleSave(s.id)}>
                            {saving[s.id] ? '…' : 'Save'}
                          </button>
                          {msg && (
                            <span style={{ fontSize: 11, color: msg.type === 'success' ? '#059669' : '#dc2626' }}>
                              {msg.text}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

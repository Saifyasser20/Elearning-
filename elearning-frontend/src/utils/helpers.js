export const getLetterGrade = (grade) => {
  if (grade === null || grade === undefined) return 'N/A';
  if (grade >= 90) return 'A';
  if (grade >= 80) return 'B';
  if (grade >= 70) return 'C';
  if (grade >= 60) return 'D';
  return 'F';
};

export const getGradeClass = (letter) => {
  const map = { A: 'grade-A', B: 'grade-B', C: 'grade-C', D: 'grade-D', F: 'grade-F' };
  return map[letter] || 'grade-NA';
};

export const getRoleBadgeClass = (role) => {
  const map = { Admin: 'badge-purple', Instructor: 'badge-blue', Student: 'badge-green' };
  return map[role] || 'badge-gray';
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
};

export const courseBannerColor = (id) => {
  const colors = [
    '#dbeafe', '#d1fae5', '#ede9fe', '#fef3c7',
    '#ffedd5', '#fce7f3', '#cffafe', '#e0f2fe'
  ];
  const emojis = ['📘', '🎓', '💡', '🚀', '🧠', '📊', '🔬', '🎨'];
  const i = (id || 0) % colors.length;
  return { color: colors[i], emoji: emojis[i] };
};

export const getInitials = (name = '') =>
  name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

export const truncate = (str, n = 80) =>
  str && str.length > n ? str.slice(0, n) + '…' : str;

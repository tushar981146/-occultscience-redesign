function triggerBlobDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadMonthlyScheduleICS(sessions) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//All India Institute of Occult Science//Student Portal//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:AIIOS Live Classes Schedule',
    'X-WR-TIMEZONE:Asia/Kolkata',
  ];

  sessions.forEach((session) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${session.id}@occultscience.in`,
      `DTSTAMP:20261128T090000Z`,
      `DTSTART;TZID=Asia/Kolkata:${session.startIso}`,
      `DTEND;TZID=Asia/Kolkata:${session.endIso}`,
      `SUMMARY:${session.title} (${session.courseTag})`,
      `DESCRIPTION:Mentor: ${session.mentor}\\nRoom: ${session.room}${session.note ? `\\nNote: ${session.note}` : ''}`,
      `LOCATION:${session.room}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerBlobDownload('AIIOS_Live_Classes_Schedule.ics', lines.join('\r\n'), 'text/calendar;charset=utf-8');
}

export function downloadStudyMaterialFile(material) {
  const safeName = material.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const content = [
    'ALL INDIA INSTITUTE OF OCCULT SCIENCE (EST. 2002)',
    'ISO 9001:2015 Certified · Verified Institutional Study Material',
    '====================================================================',
    '',
    `Document Title : ${material.title}`,
    `Author / Dept  : ${material.author}`,
    `Category       : ${material.category}`,
    `Specification  : ${material.pagesOrItems} (${material.sizeLabel})`,
    `Scholar ID     : AIIOS-2024-ST8941 (Rahul Sharma)`,
    '',
    'OVERVIEW & RESEARCH ABSTRACT',
    '----------------------------',
    material.description,
    '',
    material.excerpt,
    '',
    'ETHICAL STUDY NOTICE',
    '--------------------',
    'All course materials, anonymized Kundali charts, and Vastu grids are',
    'issued strictly for scholarly education under the 2024 Institutional Code',
    'of Occult Ethics.',
  ].join('\n');

  triggerBlobDownload(`${safeName}_study_pack.txt`, content, 'text/plain;charset=utf-8');
}

export function downloadCourseNotesFile(courseTitle, nextLecture, instructor) {
  const safeName = courseTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const content = [
    'ALL INDIA INSTITUTE OF OCCULT SCIENCE',
    'COURSE LECTURE NOTES & SYNOPSIS',
    '=====================================',
    `Course     : ${courseTitle}`,
    `Instructor : ${instructor}`,
    `Module     : ${nextLecture}`,
    `Student    : Rahul Sharma (AIIOS-2024-ST8941)`,
    '',
    'PREPARATION CHECKLIST',
    '---------------------',
    '1. Review previous module Sanskrit sutras and planetary dignity tables.',
    '2. Keep blank North Indian Kundali & D-9 Navamsha grids ready for live practicum.',
    '3. Submit any questions (Shanka) via the Ask Gurukul Faculty panel before 6:00 PM IST.',
  ].join('\n');

  triggerBlobDownload(`${safeName}_lecture_notes.txt`, content, 'text/plain;charset=utf-8');
}

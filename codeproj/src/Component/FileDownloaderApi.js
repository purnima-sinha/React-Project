import React from 'react';
import axios from 'axios';

export default function FileDownloaderApi() {
  const urls = {
    pdf: 'https://cdn.jsdelivr.net/gh/mozilla/pdf.js@master/web/compressed.tracemonkey-pldi-09.pdf',
    // fallback to txt for demo, real zip hard to find publicly with CORS:
    zip: 'https://cdn.jsdelivr.net/gh/github/gitignore@main/Node.gitignore',
  };

  async function downloadFile(type) {
    try {
      const response = await axios.get(urls[type], {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `dummy.${type}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Download failed. See console.');
      console.error(err);
    }
  }

  return (
    <div>
      <button onClick={() => downloadFile('pdf')}>Download PDF</button>
      <button onClick={() => downloadFile('zip')}>Download ZIP (demo: txt file)</button>
    </div>
  );
}

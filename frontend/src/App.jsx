import React, { useEffect, useState } from "react";
import { Eye, Download, FileText } from "lucide-react";
import Navbar from "./Navbar";

function App() {
  const [files, setFiles] = useState([]);
  const [page, setPage] = useState("home"); // Navbar page switching

  // Fetch files from backend
  useEffect(() => {
    fetch("http://localhost:5000/files")
      .then((res) => res.json())
      .then((data) => setFiles(data))
      .catch((err) => console.error("Error fetching files:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-amber-50 to-rose-100 p-10">
      {/* Navbar */}
      <Navbar setPage={setPage} />

      {/* Home Page */}
      {page === "home" && (
        <>
          <h1 className="text-5xl font-extrabold text-center text-rose-900 mb-4 drop-shadow">
            📚 Digital Notes Library
          </h1>
          <p className="text-center text-gray-700 mb-12 text-lg">
            Explore, read, and download notes just like a digital bookshelf!
          </p>

          {/* Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {files.length > 0 ? (
              files.map((file, index) => (
                <div
                  key={index}
                  className="relative bg-gradient-to-br from-white to-rose-50 border border-gray-200 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition transform p-6"
                >
                  {/* Spine effect */}
                  <div className="absolute -left-2 top-0 h-full w-2 bg-rose-300 rounded-l-lg shadow-inner"></div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-rose-800 mb-4 truncate">
                    {file.name.replace(/\.pdf$/, "").replace(/-/g, " ")}
                  </h2>

                  {/* PDF Banner */}
                  <div className="h-40 bg-gradient-to-r from-rose-100 to-amber-100 flex flex-col items-center justify-center rounded-lg shadow-inner mb-6">
                    <FileText className="w-12 h-12 text-rose-500 mb-2" />
                    <span className="text-rose-500 font-semibold text-lg text-center truncate">
                      {file.name.replace(/\.pdf$/, "")}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between">
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-full shadow-md transition"
                    >
                      <Eye size={18} /> View
                    </a>

                    <a
                      href={file.url}
                      download
                      className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-4 py-2 rounded-full shadow-md transition"
                    >
                      <Download size={18} /> Download
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-full text-gray-500 text-lg">
                No files found. Add PDFs in <code>uploads/</code> folder.
              </p>
            )}
          </div>
        </>
      )}

      {/* About Page */}
      {page === "about" && (
        <div className="max-w-3xl mx-auto mt-20 p-8 bg-white rounded-2xl shadow-2xl">
          <h1 className="text-3xl font-bold mb-4 text-gray-800 text-center">👨‍💻 About Me</h1>
          <p className="text-gray-700 text-center">
            Hi, I am <b>Niyaz Ali</b>, an aspiring <b>Java Full Stack Developer</b>. 
            Currently working on projects like <i>Muhammadi Restaurant</i> and <i>SkillMatrixPro</i>. 
            Strong knowledge in Java, Spring Boot, Hibernate, Oracle DB, and React.
          </p>
        </div>
      )}

      {/* Contact Page */}
      {page === "contact" && (
        <div className="max-w-3xl mx-auto mt-20 p-8 bg-white rounded-2xl shadow-2xl">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">📞 Contact Me</h1>

          {/* Contact Info */}
          <div className="space-y-4 mb-8 text-gray-700 text-center">
            <p className="flex items-center justify-center gap-2">
              <span className="text-rose-600 font-bold">📱</span>
              <b>Phone:</b> 8809703324
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="text-rose-600 font-bold">✉️</span>
              <b>Email:</b>{" "}
              <a href="mailto:your-email@example.com" className="text-blue-600 underline">
                your-email@example.com
              </a>
            </p>
          </div>

          {/* GitHub & LinkedIn */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gray-900 text-white px-5 py-3 rounded-2xl hover:bg-gray-800 shadow-lg transition transform hover:-translate-y-1 justify-center"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
                alt="GitHub"
                className="w-6 h-6"
              />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-blue-700 text-white px-5 py-3 rounded-2xl hover:bg-blue-800 shadow-lg transition transform hover:-translate-y-1 justify-center"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
                alt="LinkedIn"
                className="w-6 h-6"
              />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

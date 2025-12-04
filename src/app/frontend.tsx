// app/page.tsx
"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import Header from "@/components/ui/header";

export default function Frontend() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 2000)); 
    setIsLoading(false);
    alert("Summary generated successfully! (Demo mode)");
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header />

        <main className="flex-1 p-6 lg:p-12">
          <div className="max-w-3xl mx-auto">
          
            <SidebarTrigger className="mb-6 lg:hidden" />

            <div className="bg-white rounded-2xl shadow-xl p-8 border">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8" />
                <h1 className="text-3xl font-bold">Article Quiz Generator</h1>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Paste your article below to generate a summary and quiz questions. Your articles will be saved in the sidebar for future reference.
              </p>

              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Article Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a title for your article..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Article Content
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  placeholder="Paste your article content here..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
                />
              </div>

              
              <button
                onClick={handleSubmit}
                disabled={isLoading || !title || !content}
                className="w-full  transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  "Processing..."
                ) : (
                  <>
                    <div className="w-5 h-5">
                    Generate Summary </div>
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
// app/frontend.tsx
// "use client";

// import { Sparkles } from "lucide-react";
// import { useState } from "react";
// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
// import { AppSidebar } from "@/components/ui/app-sidebar";
// import Header from "@/components/ui/header";

// export default function Frontend() {
//   // Fix: Properly declare all states
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!title.trim() || !content.trim()) return;

//     setIsLoading(true);
//     // Demo delay (replace with real API call later)
//     await new Promise((resolve) => setTimeout(resolve, 2000));
//     setIsLoading(false);

//     alert("Summary generated successfully! (Demo mode)");
//   };

//   return (
//     <SidebarProvider>
//       <AppSidebar />

//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
//         <Header />

//         <main className="p-6 lg:p-12">
//           <div className="max-w-4xl mx-auto">
//             <SidebarTrigger className="mb-8 lg:hidden" />

//             <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
//               {/* Header */}
//               <div className="flex items-center gap-4 mb-8">
//                 <Sparkles className="w-12 h-12 text-purple-600" />
//                 <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                   Article Quiz Generator
//                 </h1>
//               </div>

//               {/* Title Input */}
//               <div className="mb-8">
//                 <label className="block text-sm font-semibold text-gray-700 mb-3">
//                   Article Title
//                 </label>
//                 <input
//                   type="text"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   placeholder="e.g., The Life of Genghis Khan"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all"
//                 />
//               </div>

//               {/* Content Textarea */}
//               <div className="mb-10">
//                 <label className="block text-sm font-semibold text-gray-700 mb-3">
//                   Article Content
//                 </label>
//                 <textarea
//                   value={content}
//                   onChange={(e) => setContent(e.target.value)}
//                   rows={12}
//                   placeholder="Paste your full article here..."
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all resize-none font-medium"
//                 />
//               </div>

//               {/* Submit Button */}
//               <button
//                 onClick={handleSubmit}
//                 disabled={isLoading || !title || !content}
//                 className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-xl py-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all disabled:opacity-60 disabled:transform-none flex items-center justify-center gap-4"
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-8 w-8 border-4 border-white border-t-transparent"></div>
//                     Processing...
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles className="w-8 h-8" />
//                     Generate Summary + Quiz
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </main>
//       </div>
//     </SidebarProvider>
//   );
// }
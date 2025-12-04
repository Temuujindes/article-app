// components/ui/Header.tsx
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
         
          <h1 className="text-2xl font-bold bg-bla bg-clip-text text-transparent">
            Quiz App
          </h1>
        </div>

        {/* Mobile menu button */}
       

      </div>
    </header>
  );
}// components/ui/header.tsx
// import { SidebarTrigger } from "@/components/ui/sidebar";

// export default function Header() {
//   return (
//     <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
//             <span className="text-2xl font-bold text-white">Q</span>
//           </div>
//           <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//             Quiz App
//           </h1>
//         </div>

//         <SidebarTrigger className="lg:hidden text-gray-600 hover:text-gray-900" />

//         <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full" />
//       </div>
//     </header>
//   );
// }

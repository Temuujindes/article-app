// components/app-sidebar.tsx
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { History } from "lucide-react";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2 text-lg font-semibold">
            <History className="w-5 h-5" />
            History
          </SidebarGroupLabel>

          {/* Empty History List */}
          <SidebarMenu>
            {/* No items yet */}
            <p className="text-sm text-gray-500 px-4 py-2">
             
            </p>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
// components/ui/app-sidebar.tsx
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar";
// import { History } from "lucide-react";

// const historyItems = [
//   "Genghis Khan",
//   "Figma Tips",
//   "AI in 2025",
//   "Healthy Living",
// ];

// export function AppSidebar() {
//   return (
//     <Sidebar>
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel className="text-lg font-bold flex items-center gap-3">
//             <History className="w-6 h-6" />
//             History
//           </SidebarGroupLabel>
//           <SidebarMenu>
//             {historyItems.map((item) => (
//               <SidebarMenuItem key={item}>
//                 <SidebarMenuButton asChild>
//                   <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">
//                     {item}
//                   </a>
//                 </SidebarMenuButton>
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//     </Sidebar>
//   );
// }
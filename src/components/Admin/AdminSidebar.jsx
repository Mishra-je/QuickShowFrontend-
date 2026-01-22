import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import {
  LayoutDashboardIcon,
  ListCollapseIcon,
  ListIcon,
  MenuIcon,
  XIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const AdminSidebar = () => {
  const [open, setOpen] = useState(false)       // Mobile
  const [collapsed, setCollapsed] = useState(false) // Desktop

  const user = {
    firstName: 'Admin',
    lastName: 'User',
    imageUrl: assets.profile,
  }

  const adminNavlinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboardIcon },
    { name: 'Add Shows', path: '/admin/add-shows', icon: ListIcon },
    { name: 'List Shows', path: '/admin/list-shows', icon: ListIcon },
    { name: 'List Bookings', path: '/admin/list-bookings', icon: ListCollapseIcon },
  ]

  return (
    <>
     
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-[#020617] border-b border-white/10 flex items-center px-4 z-50">
        <button onClick={() => setOpen(true)}>
          <MenuIcon className="w-6 h-6 text-white" />
        </button>
        <p className="ml-4 text-sm font-semibold text-white">Admin Panel</p>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

    
      <aside
        className={`fixed top-0 left-0 h-screen
        ${collapsed ? 'w-20' : 'w-64'}
        bg-gradient-to-b from-[#0f172a] to-[#020617]
        text-gray-300 border-r border-white/10
        flex flex-col px-3 z-50
        transition-all duration-300
        ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
     
        <button
          onClick={() => setOpen(false)}
          className="md:hidden absolute top-4 right-4"
        >
          <XIcon className="w-5 h-5 text-gray-400" />
        </button>

       
        <div className="  mt-6 mb-8 flex items-center justify-between px-2">
          {!collapsed && (
            <h1 className="text-xl font-bold text-white tracking-wide">
              <span className="text-primary">Q</span>uickShow
            </h1>
          )}

         
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:block p-2 rounded-lg hover:bg-white/10"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
        </div>

      
        <div className="flex flex-col items-center mb-10">
          <img
            src={user.imageUrl}
            alt="Admin"
            className="h-12 w-12 rounded-full border-2 border-primary"
          />

          {!collapsed && (
            <>
              <p className="mt-3 text-sm font-semibold">
                {user.firstName} {user.lastName}
              </p>
              <span className="text-xs text-gray-400">Administrator</span>
            </>
          )}
        </div>

        
        <nav className="w-full space-y-1">
          {adminNavlinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${isActive
                  ? 'bg-primary/20 text-primary'
                  : 'hover:bg-white/5 hover:text-white'}`
              }
            >
              <div className="p-2 rounded-lg bg-white/5 group-hover:bg-primary/10">
                <link.icon className="w-5 h-5" />
              </div>

              {!collapsed && (
                <span className="text-sm font-medium">
                  {link.name}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

       
        {!collapsed && (
          <div className="mt-auto mb-6 text-xs text-gray-500 text-center">
            © 2026 Admin Panel
          </div>
        )}
      </aside>
    </>
  )
}

export default AdminSidebar

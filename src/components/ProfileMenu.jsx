
import { useState, useEffect, useRef } from 'react'
import { UserRound, LogOut } from 'lucide-react'
import './ProfileMenu.css'

export default function ProfileMenu({ user, onSignOut }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleClickOutside
      )
      document.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [isOpen])

  const avatarUrl = user?.user_metadata?.avatar_url

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className="profile-avatar"
        aria-label="Abrir menú de perfil"
        aria-expanded={isOpen}
        aria-controls="profile-dropdown"
        onClick={() => setIsOpen(!isOpen)}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt=""
            className="profile-avatar-img"
          />
        ) : (
          <UserRound size={23} strokeWidth={1.7} />
        )}
      </button>

      {isOpen && (
        <div
          className="profile-dropdown"
          id="profile-dropdown"
        >
          <div className="profile-user-info">
            <div className="profile-user-avatar">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  className="profile-avatar-img"
                />
              ) : (
                <UserRound size={22} />
              )}
            </div>

            <div className="profile-user-text">
              <strong>Mi cuenta</strong>
              <span>{user.email}</span>
            </div>
          </div>

          <div className="profile-divider" />

          <button
            type="button"
            className="profile-option"
            disabled
          >
            <UserRound size={18} />
            <span>Mi perfil</span>
            <small>Próximamente</small>
          </button>

          <div className="profile-divider" />

          <button
            type="button"
            className="profile-option profile-logout"
            onClick={() => {
              setIsOpen(false)
              onSignOut()
            }}
          >
            <LogOut size={18} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      )}
    </div>
  )
}

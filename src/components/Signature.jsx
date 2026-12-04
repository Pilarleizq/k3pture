import './Signature.css'

export default function Signature() {
  return (
    <footer className="project-signature">
      <p className="signature-author">
        Designed & developed by Pilar Leiva Izquierdo
      </p>

      <p className="signature-copyright">
        © {new Date().getFullYear()} K3pture
      </p>
    </footer>
  )
}
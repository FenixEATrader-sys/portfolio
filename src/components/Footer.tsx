interface FooterProps {
  note: string
}

function Footer({ note }: FooterProps) {
  return (
    <footer className="band">
      <div className="wrap">
        <p>{note}</p>
      </div>
    </footer>
  )
}

export default Footer

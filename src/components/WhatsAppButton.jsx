import whatsappIcon from "../assets/whatsapp.png"
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/8796777518"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
    >
  {/* 💬  */}
      <img src={whatsappIcon} alt="WhatsApp"  className="whatsapp-icon"/>
    </a>
  );
}

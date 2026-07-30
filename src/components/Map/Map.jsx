export default function Map() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-gray-500 w-87.5 h-87.5">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.243885294764!2d77.4209214!3d28.5023092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9c31a060667%3A0x56a61652c1a36bef!2sLaundry%20Basket%20And%20Drycleaners!5e0!3m2!1sen!2sin!4v1785104485095!5m2!1sen!2sin"
        width="350"
        height="350"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Laundry Basket And Drycleaners"
      />
    </div>
  );
}
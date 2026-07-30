import ContactForm from "../components/ContactForm/ContactForm";
import call from "../assets/Contact/call.svg";
import gmail from "../assets/Contact/gmail.svg";
import whatsapp from "../assets/Contact/whatsapp.svg";

export default function Contact() {
  return (
    <>
      <div className="text-center md:mt-30 mt-20 mb-10 m-5">
        <h1 className="text-6xl font-extrabold mb-3">Contact Our Team</h1>
        <p className="text-2xl">Have questions or need to schedule a pickup? Our team is ready to help.</p>
      </div>
      <div className="w-full justify-center flex mb-10 items-start flex-col md:flex-row">
        <div className="w-full md:w-120">
          <ContactForm></ContactForm>
        </div>
        <div className="m-5 p-5 bg-white border-2 rounded-2xl">
          <div className="mb-5">
            <h3 className="text-2xl font-bold">Chat with us</h3>
            <p className="text-lg font-medium">Speak to our friendly team via live chat</p>
            <div className="my-1">
              <p className="flex mb-2"><img src={whatsapp} alt="" className="w-5 mr-2" /><a href="https://wa.me/8447700175" target="_blank" className="border-b-2">Start a live chat</a></p>
              <p className="flex"><img src={gmail} alt="" className="w-5 mr-2" /><a href="mailto:dryclean.laundrybasket@gmail.com" className="border-b-2">Shoot us an email</a></p>
            </div>
          </div>
          <div className="mb-5">
            <h3 className="text-2xl font-bold">Call uS</h3>
            <p className="text-lg font-medium">Call out team from Mon-Fri from 9am to 6pm.</p>
            <div className="my-1">
              <p className="flex"><img src={call} alt="" className="w-5 mr-2" /><a href="tel:+918447700715" className="border-b-2">+91 8447700715</a></p>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Visit us</h3>
            <p className="text-lg font-medium">Chat to us in person at our store.</p>
            <div className="my-1">
              <p className="w-60 lg:w-90"><a
                href="https://www.google.com/maps?ll=28.502309,77.420921&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=6243702478087613423"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Shop No.1,2,3, 4 SKG Market, Sec-141 (Shahdra), Opposite Shanti Niketan Society Sec-143
              </a></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
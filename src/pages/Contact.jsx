import React from "react";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";

function Contact() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // function onSubmit() {
    //     reset();
    // }



    const [result, setResult] = React.useState("");

    const onSubmit = async (data) => {



        const formData = new FormData();

        formData.append("access_key", "df638eeb-dcac-46a1-9f03-cd538f07617b");
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("message", data.message);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                toast.success("Message Sent Successfully ✅");
                reset();
            } else {
                toast.error("Error:")
            }
        } catch (error) {
            setResult("Error: " + error.message)
        }
    };

    return (
        <div className="px-[10%] py-[5%] flex flex-col justify-center items-center">
            <Toaster/>
            
            <h1 className="text-4xl  leading-loose" >Contact Us</h1>
            <form className="flex flex-col justify-center items-center" onSubmit={handleSubmit(onSubmit)} >
                {/* Name */}
                <input autoComplete="off" {...register("name", { required: "Please Enter Your Name" })} className="border-2 border-[#212121] px-4 py-2 mt-5 w-100 outline-0 max-sm:w-70" type="text" placeholder="Enter Your Name" />
                <div>{!errors.name ? <p className="invisible text-sm text-red-500 text-center">{" _"}</p> : <p className="text-sm text-red-500 text-center">{errors.name.message}</p>}</div>

                {/* Email */}

                <input autoComplete="off" {...register("email", { required: "Please Enter Your Email" })} type="email" placeholder="Enter Your Email" className="border-2  max-sm:w-70 border-[#212121] px-3 py-2 mt-2 w-100 outline-0" />
                <div>{!errors.email ? <p className="invisible text-sm text-red-500 text-center">{" _"}</p> : <p className="text-sm text-red-500 text-center">{errors.email.message}</p>}</div>

                {/* Message */}

                <textarea autoComplete="off"  {...register("message", { required: "Please Enter Your Message" })} name="message" className="h-50 border-2 border-[#212121]  max-sm:w-70 px-4 py-2 mt-2 w-100 outline-0" placeholder="Enter Your Message" ></textarea>
                <div>{!errors.message ? <p className="invisible text-sm text-red-500 text-center">{" _"}</p> : <p className="text-sm text-red-500 text-center">{errors.message.message}</p>}</div>

                <button type="submit" value="send">SEND</button>
            </form>
        </div>
    );
}
export default Contact;
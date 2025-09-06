import React from 'react'
import Login from "../Components/Login";
import { useForm } from "react-hook-form";
const Contact = () => {
   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();
    const onSubmit = (data) => console.log(data);  
  return (
    <>
      <div id="my_modal_1" className="flex h-screen items-center justify-center ">
        <div className="border-[2px] shadow-2xl p-5 rounded-md flex">
          {/* if there is a button in form, it will close the modal */}

          <form onSubmit={handleSubmit(onSubmit)}>
            <h3 className="font-bold text-lg">Contact Us</h3>
            <div className="mt-4 space-y-2">
              <span>Name</span>
              <br />
              <input
                type="Name"
                placeholder="Enter your name"
                className="w-80 px-3 border rounded-md outline-none py-1"
                {...register("Name", { required: true })}
              />
              <br />
              {errors.Name && (
                <span className="text-sm text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div className="mt-4 space-y-2">
              <span>Mobile no</span>
              <br />
              <input
                type="number"
                inputMode='numeric'
                placeholder="Enter your phone number"
                className="w-80 px-3 border rounded-md outline-none py-1"
                {...register("number", { required: true })}
              />
              <br />
              {errors.number && (
                <span className="text-sm text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-80 px-3 border rounded-md outline-none py-1"
                {...register("email", { required: true })}
              />
              <br />
              {errors.email && (
                <span className="text-sm text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div className="flex justify-around">
              <button className="bg-pink-500 text-white  h-8 border rounded-md mt-4 hover:text-xl duration-300 px-3 ">
                submit
              </button>
            </div>
          </form>
          <a href="/" className="text-3xl">
            *
          </a>
          
        </div>
      </div>
    </>
  )
}

export default Contact

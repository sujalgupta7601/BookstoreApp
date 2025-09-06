import React from "react";
import { useForm } from "react-hook-form";
const Login = () => {
  

const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => console.log(data);
  return (
    <div >
      <dialog id="my_modal_3" className="modal ">
        <div className="modal-box dark:text-white dark:bg-slate-900">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <a
              href="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </a>

            <h3 className="font-bold text-lg">Login</h3>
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
               {errors.email && <span className="text-sm text-red-600">This field is required</span>}
            </div>
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-80 px-3 border rounded-md outline-none py-1"
                {...register("password", { required: true })}
              />
              <br />
              {errors.password && <span className="text-sm text-red-600">This field is required</span>}
            </div>
            <div className="flex justify-around">
              <button className="bg-pink-500 text-white  h-8 border rounded-md mt-4 hover:text-xl duration-300 px-3 ">
                Login
              </button>
              <div className="flex mt-4">

                <p>Not registerd?</p>{" "}
                <a
                  href="/signup"
                  className="underline text-blue-600 cursor:pointer"
                >
                  signup
                </a>
              </div>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Login;

import React from "react";
import { useForm } from "react-hook-form";

function FormHandling2() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="">Enter email</label>
        <input
          type=""
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <p className="text-danger">{errors.email.message}</p>}
        <br />

        <label htmlFor="">Enter password</label>
        <input
          type="text"
          {...register("password", {
            required: "password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters are required",
            },
            maxLength:{
              value:16,
              message:"Maximum 16 characters are allowed"
            }
          })}
        />

        {errors.password && (
          <p className="text-danger">{errors.password.message}</p>
        )}
        <br />

        <input type="submit" />
      </form>
    </div>
  );
}

export default FormHandling2;

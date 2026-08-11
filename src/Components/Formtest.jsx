import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Formtest = () => {
    const { register, handleSubmit, watch, formState: { error } } = useForm();
    const onSubmit = (data) => {
        console.log(data);

    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input className='border border-gray-300 ' {...register("firstName")} placeholder='First Name' watch={watch("firstName")} />
            <input className='border border-gray-300 ' {...register("lastName")} placeholder='Last Name' />
            <input className='border border-gray-300 ' {...register("email")} placeholder=' email' />
            <input type="password" className='border border-gray-300' {...register("password"), { required: "parol majburiy", minLength: { value: 6, message: "password must be at least 6 characters" } }} placeholder='password' />
            {error.pasword && <p className='text-red-500' >{appendErrors.pasword.message}</p>}
            <button type='submit'>Submit</button>
        </form>
    )
}

export default Formtest
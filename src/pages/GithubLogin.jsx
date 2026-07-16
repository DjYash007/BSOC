import React from 'react'
import { Github } from '../assets/Github';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useFirebase } from '../context/Firebase';

const GithubLogin = () => {

  const firebase = useFirebase()
  console.log(firebase)

  const navigate = useNavigate()

  const handleLogin = () => {

    firebase.signinwithgithub();

  }

  useEffect(() => {
    if (firebase.isLoggedIn) {
      console.log(firebase.user)
      navigate("/");
    }
  }, [firebase.isLoggedIn]);


  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center pt-32 px-10 md:px-20 pb-20  text-white bg-black  ">

      <div className="w-full max-w-md flex flex-col items-center -mt-32">

        <div className='w-full pb-10 mb-6'>
          <h1 className='flex items-center justify-center w-full text-6xl font-semibold'>Sign In</h1>
        </div>

        <p className="mb-12 text-zinc-400 text-lg">
          Join BSoC using your GitHub account
        </p>


        <button
          onClick={handleLogin}
          className=" w-full flex items-center justify-center gap-3 border-2 border-zinc-500 px-8 py-4 rounded-full font-medium cursor-pointer transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black text-lg group"
        >
          <Github className="w-6 h-6" />
          Continue with GitHub
        </button>

      </div>
    </div>
  )
}

export default GithubLogin

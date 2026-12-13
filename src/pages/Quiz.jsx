import React from 'react'
import { useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { useEffect } from 'react'
import { Test } from '../components'
import {quizzes} from "../data/data"

function Quiz() {
  const { title } = useParams()
    
  console.log(title);
  useEffect(() => {
    document.title = "Quiz " + title;
  }, [title])


  return (
    <div>
      {quizzes && <Test questions={quizzes[0]}/> }
      
    </div>
  )
}

export default Quiz

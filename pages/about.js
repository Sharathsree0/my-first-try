import Link from "next/link"

export default function About({message}) {
  return (
    <div>
        <h1>hi this is about page</h1>
        <p style={{color:'blue'}}>server says:{message}</p>
        <Link href="/">go back home</Link>
    </div>
  )
}

export async function getServerSideProps(){
    const fetchMessage="hey i was generated from server before page loading";
    return {
        props:{
            message:fetchMessage
        }
    }
}
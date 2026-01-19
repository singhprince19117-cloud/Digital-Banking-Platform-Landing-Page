import Card from "./cards_content"

export default function Rightcard() {
    let count = 0;
    const txt = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores perferendis sed quidem distinctio suscipit. Sit voluptate at in deserunt ea? dusropte"

    return (
        <div className="flex">
            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1706303404886-9bf44ff6bb28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHBob25lfGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt}
                    mood="Satisfied" />

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1732098510733-5171132a3cb6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMGluJTIwbmlnaHR8ZW58MHwxfDB8fHww"
                    text={txt} 
                    mood="Underbanked"/>

             <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1732098508768-821b33fb4166?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdvcmtpbmclMjBpbiUyMG5pZ2h0fGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt} 
                    mood="Underbanked"/>

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1661688537412-656aeff525ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA3fHx3b3JraW5nJTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt}
                    mood="Underserved" />

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1706303406210-7decc9c36d93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wzfHx8ZW58MHx8fHx8"
                    text={txt}
                    mood="Underbanked" />

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1732098510768-cd7d041d49c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMGluJTIwbmlnaHR8ZW58MHwxfDB8fHww"
                    text={txt}
                    mood="Underserved" />

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1732098510810-cc098ab9f2a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fHdvcmtpbmclMjBpbiUyMG5pZ2h0fGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt}
                    mood="Underserved" />

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1661589915345-51d6f69f4b1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA4fHx3b3JraW5nJTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt} 
                    mood="Underbanked"/>

            <Card no={count+=1}
                    src="https://images.unsplash.com/photo-1574966740429-6158cb530208?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTYxfHx3b3JraW5nJTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8MA%3D%3D"
                    text={txt} 
                    mood="Underbanked"/>

            <Card no={count+=1}
                    src="https://plus.unsplash.com/premium_photo-1732098508853-6f984fa81819?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww"
                    text={txt}
                    mood="Underserved" />
        </div>
    )
}
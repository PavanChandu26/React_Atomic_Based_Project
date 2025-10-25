import Section1 from "./component/Section1/Section1";
const App = () => {
  const users=[
    {
      img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'',
      tag:'Olivia'

    },
    {
        img:'https://images.unsplash.com/photo-1607699032287-f58742a2693d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'',
      tag:'Emma'

    },
    {
      img:'https://images.unsplash.com/photo-1615801086396-ee1d1fe1b050?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY0fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600',
      intro:'',
      tag:'Ava'
    },
    {
      img:'https://images.unsplash.com/photo-1731433452456-27b58e5a0023?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDgxfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600',
      intro:'',
      tag:'Charlotte'
    }

  ]
    return (
        
            
          <Section1 users={users}/> 
        
    );
}

export default App;
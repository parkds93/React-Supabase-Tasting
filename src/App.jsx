import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { supabase } from './SupabaseClient'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [reason, setReason] = useState('');

  const [leaves, setLeaves] = useState([]);

  // 입력
  const applyLeave = async () => {
    const { data, error } = await supabase
    .from('annual_leaves')
    .insert([
      {
        employee_name: '박대성',
        leave_type: '연차',
        start_date: '2026-01-23',
        end_date: '2026-01-23',
        reason: '개인 사정'
      }
    ])

    if (error) console.error('Error', error)
    else console.log('신청 완료', data)
  }

  // 조회
  const getLeaves = async () => {
    // PostgreDB | annual_leaves | select(*) | order(created_at,desc)
    const result = await supabase.from('annual_leaves').select('*').order('created_at', { ascending: false });

    if ( result.error ) console.log('에러:', result.error );
    else{
      console.log(result.data);
      setLeaves(result.data);
    }
  }

  useEffect(()=>{
    getLeaves();
  },[])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={getLeaves}>
          신청자 조회
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse'}}>
        <thead>
          <tr>
            <th>이름</th>
            <th>사유</th>
            <th>신청일</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((item)=>(
            <tr key={item.id}>
              <td>{item.employee_name}</td>
              <td>{item.reason}</td>
              <td>{item.created_at.split('T')[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

import React, {useState} from 'react';
import { Button, Input, List, Card, Space, Typography } from 'antd';
const { Title } = Typography;

const API = 'http://localhost:8080/api/tasks';

export default function App(){
  const [name,setName]=useState('');
  const [tasks,setTasks]=useState<any[]>([]);
  const fetchAll = async ()=>{
    try{
      const r = await fetch(API);
      const j = await r.json();
      setTasks(Array.isArray(j)?j:[]);
    }catch(e){console.error(e)}
  };
  return (<div style={{padding:20}}>
    <Title level={3}>Kaiburr - Tasks UI (Demo)</Title>
    <Space direction="vertical" style={{width:400}}>
      <Input placeholder="Search name substring" value={name} onChange={e=>setName(e.target.value)}/>
      <Button onClick={async ()=>{ if(name){ const r=await fetch(API+'?name='+encodeURIComponent(name)); const j=await r.json(); setTasks(Array.isArray(j)?j:[]);} else fetchAll();}}>Search / Fetch</Button>
      <Button onClick={fetchAll}>Fetch All</Button>
      <List dataSource={tasks} renderItem={item=>(
        <List.Item>
          <Card title={item.name}>
            <div>Owner: {item.owner}</div>
            <div>Command: {item.command}</div>
            <div>Executions: {(item.taskExecutions||[]).length}</div>
          </Card>
        </List.Item>
      )} />
    </Space>
  </div>);
}
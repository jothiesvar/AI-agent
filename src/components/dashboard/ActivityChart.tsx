import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
export function ActivityChart() {
  const data = [{
    name: 'Mon',
    conversations: 400,
    resolutions: 240
  }, {
    name: 'Tue',
    conversations: 300,
    resolutions: 198
  }, {
    name: 'Wed',
    conversations: 550,
    resolutions: 380
  }, {
    name: 'Thu',
    conversations: 420,
    resolutions: 308
  }, {
    name: 'Fri',
    conversations: 500,
    resolutions: 400
  }, {
    name: 'Sat',
    conversations: 280,
    resolutions: 220
  }, {
    name: 'Sun',
    conversations: 240,
    resolutions: 180
  }];
  return <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{
          fontSize: 12
        }} tickLine={false} axisLine={false} />
          <YAxis tick={{
          fontSize: 12
        }} tickLine={false} axisLine={false} />
          <Tooltip />
          <Line type="monotone" dataKey="conversations" stroke="#6366f1" strokeWidth={2} activeDot={{
          r: 8
        }} dot={{
          r: 4
        }} />
          <Line type="monotone" dataKey="resolutions" stroke="#22c55e" strokeWidth={2} dot={{
          r: 4
        }} />
        </LineChart>
      </ResponsiveContainer>
    </div>;
}
import { BsNewspaper } from 'react-icons/bs';
import { BsBarChart } from 'react-icons/bs';
import {
  BsFillArchiveFill,
  BsFillGrid3X3GapFill,
  BsPeopleFill,
  BsFillBellFill,
} from 'react-icons/bs';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

function Home() {
  const data = [
    { name: 'Page A', uv: 9000, pv: 2400, amt: 2400 },
    { name: 'Page B', uv: 3000, pv: 1398, amt: 3000 },
    { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
    { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
    { name: 'Page F', uv: 2390, pv: 3800, amt: 2500 },
    { name: 'Page G', uv: 3490, pv: 4300, amt: 2100 },
  ];

  const mainContainerStyle = {
    padding: '20px',
  };

  const mainTitleStyle = {
    marginBottom: '20px',
  };

  const mainCardsStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '20px',
  };

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    textAlign: 'center',
    width: '200px',
  };

  const cardInnerStyle = {
    marginBottom: '15px',
  };

  const cardH3Style = {
    marginBottom: '10px',
  };

  const cardIconStyle = {
    fontSize: '30px',
    marginBottom: '10px',
  };

  return (
    <main style={mainContainerStyle}>
      <div style={mainTitleStyle}>{/* <h3>DASHBOARD</h3> */}</div>

      {/* Cards */}
      <div
        style={{
          marginLeft: '200px',
        }}
      >
        <div style={mainCardsStyle}>
          <div style={cardStyle}>
            <div style={cardInnerStyle}>
              <h3 style={cardH3Style}>ARTICLE PUBLISHED</h3>
              <BsNewspaper style={cardIconStyle} />
            </div>
            <h1>300</h1>
          </div>
          <div style={cardStyle}>
            <div style={cardInnerStyle}>
              <h3 style={cardH3Style}>NEWS CATEGORIES</h3>
              <BsFillGrid3X3GapFill style={cardIconStyle} />
            </div>
            <h1>12</h1>
          </div>
          <div style={cardStyle}>
            <div style={cardInnerStyle}>
              <h3 style={cardH3Style}>TOTAL PAGE VIEWS</h3>
              <BsPeopleFill style={cardIconStyle} />
            </div>
            <h1>33</h1>
          </div>
          <div style={cardStyle}>
            <div style={cardInnerStyle}>
              <h3 style={cardH3Style}>STATS</h3>
              <BsBarChart style={cardIconStyle} />
            </div>
            <h1>42</h1>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div
        style={{
          width: '100%',
          height: '50%',
          overflow: 'hidden',
          display: 'flex',
        }}
      >
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart
            width={500}
            height={300}
            data={data}
            margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey='pv' fill='#8884d8' />
            <Bar dataKey='uv' fill='#82ca9d' />
          </BarChart>
        </ResponsiveContainer>

        <ResponsiveContainer width='100%' height='100%'>
          <LineChart
            width={500}
            height={300}
            data={data}
            margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type='monotone'
              dataKey='pv'
              stroke='#8884d8'
              activeDot={{ r: 8 }}
            />
            <Line type='monotone' dataKey='uv' stroke='#82ca9d' />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}

export default Home;

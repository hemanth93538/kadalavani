import { Link } from 'react-router-dom';
import style from './HomeSidebar.module.css';
const HomeSidebar = () => {
  return (
    <div
      style={{
        borderRight: '1px solid #ccc',
        width: 140,
        display: 'flex',
        backgroundColor: '#C1C0BD',
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 700, marginLeft: 20 }}>
        <Link to='/dashboard' style={{ textDecoration: 'none' }}>
          <div
            style={{
              padding: 15,
              cursor: 'pointer',
              background: '#BBBAB9',
              // backgroundImage: 'linear-gradient( to right, orange, yellow)',
              marginTop: '15px',
              borderRadius: '5px',
              textAlign: 'center',
              color: 'black',
            }}
          >
            {' '}
            Dashboard
          </div>
        </Link>
        <Link to='/categories' style={{ textDecoration: 'none' }}>
          <div
            style={{
              padding: 15,
              cursor: 'pointer',
              background: '#BBBAB9',
              // backgroundImage: 'linear-gradient( to right, orange, yellow)',
              marginTop: '15px',
              borderRadius: '5px',
              textAlign: 'center',
              color: 'black',
            }}
          >
            {' '}
            Categories
          </div>
        </Link>
        <Link to='/tags' style={{ textDecoration: 'none' }}>
          <div
            style={{
              padding: 15,
              cursor: 'pointer',
              background: '#BBBAB9',
              // backgroundImage: 'linear-gradient( to right, orange, yellow)',
              marginTop: '15px',
              borderRadius: '5px',
              textAlign: 'center',
              color: 'black',
            }}
          >
            {' '}
            Tags
          </div>
        </Link>
        <Link to='/news' style={{ textDecoration: 'none' }}>
          <div
            style={{
              padding: 15,
              cursor: 'pointer',
              background: '#BBBAB9',
              // backgroundImage: 'linear-gradient( to right, orange, yellow)',
              marginTop: '15px',
              borderRadius: '5px',
              textAlign: 'center',
              color: 'black',
            }}
          >
            {' '}
            News
          </div>
        </Link>
      </div>
    </div>
  );
};
export default HomeSidebar;

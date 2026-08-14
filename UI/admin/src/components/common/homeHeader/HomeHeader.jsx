import style from './HomeHeader.module.css';
const HomeHeader = () => {
  return (
    <div style={{ borderBottom: '1px solid #ccc' }}>
      <div style={{ display: 'flex' }}>
        <div
          style={{
            fontSize: 45,
            color: '#ff0000',
            fontWeight: 600,
            textAlign: 'center',
            padding: 10,
            paddingTop: 15,
            flex: 1,
            background: '#ffff',
            backgroundImage: 'linear-gradient( to right, orange, yellow)',
          }}
        >
          ಕಡಲ
          {/* <img
            src='https://th.bing.com/th?id=OIP.UTbejLN23e3S4lLg3_lM2gHaHa&w=249&h=250&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2'
            alt='image'
            style={{ width: '60px', height: '60px', borderRadius: '50%' }}
          /> */}
          ವಾಣಿ
        </div>
      </div>
    </div>
  );
};
export default HomeHeader;

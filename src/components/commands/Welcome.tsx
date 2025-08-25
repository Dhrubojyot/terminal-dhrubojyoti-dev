import {
  Cmd,
  HeroContainer,
  Link,
  PreImg,
  PreName,
  PreNameMobile,
  PreWrapper,
  Seperator,
} from "../styles/Welcome.styled";

const Welcome: React.FC = () => {
  return (
    <HeroContainer data-testid="welcome">
      <div className="info-section">
        <PreName style={{
          color: '#fdcb6e', // name color
        }}>
          {`
██████╗ ██╗  ██╗██████╗ ██╗   ██╗██████╗  ██████╗      ██╗██╗   ██╗ ██████╗ ████████╗██╗
██╔══██╗██║  ██║██╔══██╗██║   ██║██╔══██╗██╔═══██╗     ██║╚██╗ ██╔╝██╔═══██╗╚══██╔══╝██║
██║  ██║███████║██████╔╝██║   ██║██████╔╝██║   ██║     ██║ ╚████╔╝ ██║   ██║   ██║   ██║
██║  ██║██╔══██║██╔══██╗██║   ██║██╔══██╗██║   ██║██   ██║  ╚██╔╝  ██║   ██║   ██║   ██║
██████╔╝██║  ██║██║  ██║╚██████╔╝██████╔╝╚██████╔╝╚█████╔╝   ██║   ╚██████╔╝   ██║   ██║
╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═════╝  ╚═════╝  ╚════╝    ╚═╝    ╚═════╝    ╚═╝   ╚═╝

 ██████╗██╗  ██╗ █████╗ ██╗  ██╗██████╗  █████╗ ██████╗  ██████╗ ██████╗ ████████╗██╗   ██╗
██╔════╝██║  ██║██╔══██╗██║ ██╔╝██╔══██╗██╔══██╗██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝╚██╗ ██╔╝
██║     ███████║███████║█████╔╝ ██████╔╝███████║██████╔╝██║   ██║██████╔╝   ██║    ╚████╔╝ 
██║     ██╔══██║██╔══██║██╔═██╗ ██╔══██╗██╔══██║██╔══██╗██║   ██║██╔══██╗   ██║     ╚██╔╝  
╚██████╗██║  ██║██║  ██║██║  ██╗██║  ██║██║  ██║██████╔╝╚██████╔╝██║  ██║   ██║      ██║   
 ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝      ╚═╝   
          `}
        </PreName>
        <PreWrapper>
          <PreNameMobile style={{
            color: '#fdcb6e', // name color
          }}>
            {`
██████╗ ██╗  ██╗██████╗ ██╗   ██╗██████╗  ██████╗ 
██╔══██╗██║  ██║██╔══██╗██║   ██║██╔══██╗██╔═══██╗
██║  ██║███████║██████╔╝██║   ██║██████╔╝██║   ██║
██║  ██║██╔══██║██╔══██╗██║   ██║██╔══██╗██║   ██║
██████╔╝██║  ██║██║  ██║╚██████╔╝██████╔╝╚██████╔╝
╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═════╝  ╚═════╝ 

     ██╗██╗   ██╗ ██████╗ ████████╗██╗
     ██║╚██╗ ██╔╝██╔═══██╗╚══██╔══╝██║
     ██║ ╚████╔╝ ██║   ██║   ██║   ██║
██   ██║  ╚██╔╝  ██║   ██║   ██║   ██║
╚█████╔╝   ██║   ╚██████╔╝   ██║   ██║
 ╚════╝    ╚═╝    ╚═════╝    ╚═╝   ╚═╝

 ██████╗██╗  ██╗ █████╗ ██╗  ██╗██████╗  █████╗ 
██╔════╝██║  ██║██╔══██╗██║ ██╔╝██╔══██╗██╔══██╗
██║     ███████║███████║█████╔╝ ██████╔╝███████║
██║     ██╔══██║██╔══██║██╔═██╗ ██╔══██╗██╔══██║
╚██████╗██║  ██║██║  ██║██║  ██╗██║  ██║██║  ██║
 ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝

██████╗  ██████╗ ██████╗ ████████╗██╗   ██╗
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝╚██╗ ██╔╝
██████╔╝██║   ██║██████╔╝   ██║    ╚████╔╝ 
██╔══██╗██║   ██║██╔══██╗   ██║     ╚██╔╝  
██████╔╝╚██████╔╝██║  ██║   ██║      ██║   
╚═════╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝      ╚═╝   
          `}
          </PreNameMobile>
        </PreWrapper>
        <div style={{ 
          color: '#ff8c00', 
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '10px'
        }}>
          Welcome to my terminal portfolio. [Version 1.0.0]
        </div>
        <Seperator>----</Seperator>
        <div style={{
          color: '#00ff88',
          lineHeight: '1.6',
          marginBottom: '15px'
        }}>
          <span style={{ color: '#ffffff' }}>About:</span> This is a terminal UI portfolio - an interactive command-line interface
          that brings the nostalgic feel of classic terminals to the modern web. This unique approach
          showcases both technical expertise and creative presentation in a developer-friendly format.
        </div>
        <Seperator>----</Seperator>
        <div>
          For a list of available commands, type `<Cmd>help</Cmd>`.
        </div>
      </div>
      <div className="illu-section">
        <div style={{
          fontSize: '18px',
          lineHeight: '1.6',
          color: '#00ff88',
          fontFamily: 'monospace',
          margin: '20px 0'
        }}>

        </div>
      </div>
    </HeroContainer>
  );
};

export default Welcome;
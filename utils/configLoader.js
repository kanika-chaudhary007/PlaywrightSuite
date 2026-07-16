const fs = require('fs');
const path = require('path');

class ConfigLoader {
  constructor() {
    this.config = {};
    this.data = {};
    this.loadConfig();
    this.loadData();
  }

  loadConfig() {
    // Try multiple config paths
    const configPaths = [
      path.join(__dirname, '../config/config.properties'),
      path.join(__dirname, '../resources/config.properties'),
      path.join(process.cwd(), 'config/config.properties'),
      path.join(process.cwd(), 'resources/config.properties')
    ];
    
    for (const configPath of configPaths) {
      if (fs.existsSync(configPath)) {
        const content = fs.readFileSync(configPath, 'utf-8');
        const lines = content.split('\n');
        lines.forEach(line => {
          line = line.trim();
          if (line && !line.startsWith('#') && line.includes('=')) {
            const [key, ...valueParts] = line.split('=');
            const value = valueParts.join('=').trim();
            this.config[key.trim()] = value;
          }
        });
        break; // Use first found config file
      }
    }
  }

  loadData() {
    // Try multiple data paths
    const dataPaths = [
      path.join(__dirname, '../config/data.properties'),
      path.join(__dirname, '../resources/data.properties'),
      path.join(process.cwd(), 'config/data.properties'),
      path.join(process.cwd(), 'resources/data.properties')
    ];
    
    for (const dataPath of dataPaths) {
      if (fs.existsSync(dataPath)) {
        const content = fs.readFileSync(dataPath, 'utf-8');
        const lines = content.split('\n');
        lines.forEach(line => {
          line = line.trim();
          if (line && !line.startsWith('#') && line.includes('=')) {
            const [key, ...valueParts] = line.split('=');
            const value = valueParts.join('=').trim();
            this.data[key.trim()] = value;
          }
        });
        break; // Use first found data file
      }
    }
  }

  getConfig(key) {
    return this.config[key] || process.env[key] || '';
  }

  getData(key) {
    return this.data[key] || '';
  }

  getSystemUrl() {
    const environment = this.getSystemEnvironment();
    const urlEnv = process.env.Url || process.env.URL || '';
    const configFileName = process.env.CONFIG_FILE_NAME || this.config.environment || 'live';
    

    console.log(`Determining URL for environment: ${environment}`);

    if (environment) {
      const urlMap = {
        '99sanity': this.config.siteURL99 || this.config.url,
        'sanity15': this.config.sanity15,
        'sanity2': this.config.sanity2,
        'sanity3': this.config.sanity3,
        'sanity7': this.config.sanity7,
        'sanity8': this.config.sanity8,
        'sanity9': this.config.sanity9,
        'sanity10': this.config.sanity10,
        'sanity11': this.config.sanity11,
        'live': this.config.siteURL || this.config.live,
        'stage': this.config.stageURL,
        'stage2': this.config.stage2URL,
        'setup1': this.config.devsetup1,
        'setup2': this.config.devsetup2,
        'setup3': this.config.devsetup3,
        'setup4': this.config.devsetup4,
        'setup5': this.config.devsetup5,
      };
      return urlMap[urlEnv.toLowerCase() || environment] || this.config.SanityURL || this.config.url || 'https://www.99acres.com/';
    } else {
      if (configFileName.includes('live')) {
        return this.config.siteURL || this.config.live || 'https://www.99acres.com/';
      } else if (configFileName.includes('stage2')) {
        return this.config.stage2URL || 'https://stage2.99acres.com/';
      } else if (configFileName.includes('stage')) {
        return this.config.stageURL || 'https://stage1.99acres.com/';
      } else if (configFileName.includes('setup')) {
        return this.config.devsetup || 'http://setupdev-2.infoedge.com/';
      } else {
        return this.config.SanityURL || this.config.url || 'http://sanity8.infoedge.com';
      }
    }
  }

  getSystemEnvironment() {
    const env = process.env.environment || process.env.ENV || '';
    if (env.includes('live') || env.includes('stage')) {
      return 'live';
    } else if (env.includes('Sanity') || env.includes('sanity')) {
      return 'sanity';
    } else if (env.includes('setup')) {
      return 'setup';
    }
    return null;
  }

  getOldCookieVal() {
    return process.env.oldCookie || this.config.oldDesktopCookie || '15';
  }

  getNewCookieVal() {
    return process.env.newCookie || this.config.newCookie || 'not required';
  }

  getCookieValue() {
    return process.env.cookieValue || this.config.cookieValue || '';
  }
}

module.exports = new ConfigLoader();


import type { NextConfig } from 'next'
import path from 'path';
 
const nextConfig: NextConfig = {
   webpack(config) {
    config.resolve.alias['@'] = path.resolve(process.cwd());
    return config;
  },
  sassOptions: {
    implementation: 'sass-embedded',
  },
  
}
 
export default nextConfig

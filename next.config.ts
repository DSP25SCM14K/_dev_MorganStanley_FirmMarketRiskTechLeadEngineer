import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 output:"export",basePath:process.env.NODE_ENV==="production"?"/_dev_MorganStanley_FirmMarketRiskTechLeadEngineer":"",assetPrefix:process.env.NODE_ENV==="production"?"/_dev_MorganStanley_FirmMarketRiskTechLeadEngineer/":"",images:{unoptimized:true},trailingSlash:true,turbopack:{root:process.cwd()}
};

export default nextConfig;

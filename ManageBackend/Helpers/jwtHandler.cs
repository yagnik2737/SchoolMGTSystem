using Microsoft.IdentityModel.Tokens;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ManageBackend.helpers
{
    public class jwtHandler
    {
        private readonly IConfiguration _configuration;
        private readonly IConfigurationSection _jwtSettings;
        public jwtHandler(IConfiguration config)
        {
            _configuration = config;
            _jwtSettings = _configuration.GetSection("JwtSettings");
        }

        public string generatetoken(string role , string username , string contact)
        {
            var claimlist = new List<Claim>
            {
                new Claim(ClaimTypes.Role, role),
                new Claim(ClaimTypes.Name , username),
                new Claim("contact" , contact) ,
            };

            var secretkey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtSettings.GetSection("securitykey").Value));
            var signingcredentials = new SigningCredentials(secretkey, SecurityAlgorithms.HmacSha256);

            var tokenoptions = new JwtSecurityToken(
            issuer: _jwtSettings["validissuer"],
            audience: _jwtSettings["validaudience"],
            claims: claimlist,
            expires: DateTime.Now.AddMinutes(Convert.ToDouble(_jwtSettings["expiryinminutes"])),
            signingCredentials: signingcredentials);

            var token = new JwtSecurityTokenHandler().WriteToken(tokenoptions);
            return token;
        }
    }
}

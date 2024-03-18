
using ManageBackend.Models;
using ManageBackend.Services.Area;
using ManageBackend.Services.auth;
using ManageBackend.Services.ExamShedual;
using ManageBackend.Services.Fees;
using ManageBackend.Services.Gallary;
using ManageBackend.Services.Holiday;
using ManageBackend.Services.NoticeBoard;
using ManageBackend.Services.Results;
using ManageBackend.Services.Standards;
using ManageBackend.Services.Students;
using ManageBackend.Services.Subjects;
using ManageBackend.Services.Teachers;
using ManageBackend.Services.Users;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;

namespace ManageBackend
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            //builder.Services.AddSwaggerGen();
            builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());
            builder.Services.AddSwaggerGen(opt =>
            {
                opt.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
                {
                    Title = "SMS APIs",
                    Version = "v1",
                    Description = "Customized APIs",

                });
                opt.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    Description = "Standard Authorization header using the Bearer scheme. Example: \"bearer {token}\"",
                    In = ParameterLocation.Header,
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    BearerFormat = "JWT",
                    Scheme = "Bearer"
                });
                opt.AddSecurityRequirement(new OpenApiSecurityRequirement
       {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type=ReferenceType.SecurityScheme,
                    Id="Bearer"
                }
            },
            new string[]{}
                    }
                });
            });

            builder.Services.AddCors(option => option.AddPolicy("mycors", builder => builder.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));
            
            builder.Services.AddDbContext<Sem6DbContext>(option => option.UseSqlServer(builder.Configuration.GetConnectionString("dbconnection")));
            
            var jwtSettings = builder.Configuration.GetSection("JwtSettings");
            builder.Services.AddAuthentication(opt =>
            {
                opt.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                opt.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            }).AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = jwtSettings["validIssuer"],
                    ValidAudience = jwtSettings["validAudience"],
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8
                        .GetBytes(jwtSettings.GetSection("securityKey").Value))
                };
            });

            builder.Services.AddScoped<IAuthService, AuthService>();
            builder.Services.AddScoped<IUesrService, Userservice>();
            builder.Services.AddScoped<ITeacherService, TeacherService>();
            builder.Services.AddScoped<IStudentService, StudentService>();
            builder.Services.AddScoped<IAreaService , AreaService>();
            builder.Services.AddScoped<ISubjectService, SubjectService>();
            builder.Services.AddScoped<IStandardServicecs, StandardService>();
            builder.Services.AddScoped<IGallaryService, GallaryService>();
            builder.Services.AddScoped<IExamShedualService ,ExamSchedualService>();
            builder.Services.AddScoped<INoticeboardService, NoticeboardService>();
            builder.Services.AddScoped<IHolidayService , HolidayService>();
            builder.Services.AddScoped<IResultService, resultService>();
            builder.Services.AddScoped<IFeesService , FeesService>();   

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();
            app.UseCors("mycors");
            app.UseAuthentication();
            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}

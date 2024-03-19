using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Models;

public partial class Sem6DbContext : DbContext
{
    public Sem6DbContext()
    {
    }

    public Sem6DbContext(DbContextOptions<Sem6DbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AddressArea> AddressAreas { get; set; }

    public virtual DbSet<City> Cities { get; set; }

    public virtual DbSet<ExamShedual> ExamSheduals { get; set; }

    public virtual DbSet<ExamShedualAttechement> ExamShedualAttechements { get; set; }

    public virtual DbSet<FeesPayment> FeesPayments { get; set; }

    public virtual DbSet<FessAmount> FessAmounts { get; set; }

    public virtual DbSet<Gallary> Gallaries { get; set; }

    public virtual DbSet<Holiday> Holidays { get; set; }

    public virtual DbSet<NoticeBoard> NoticeBoards { get; set; }

    public virtual DbSet<Result> Results { get; set; }

    public virtual DbSet<Role> Roles { get; set; }

    public virtual DbSet<Standard> Standards { get; set; }

    public virtual DbSet<State> States { get; set; }

    public virtual DbSet<Student> Students { get; set; }

    public virtual DbSet<StudentAttechment> StudentAttechments { get; set; }

    public virtual DbSet<StudentResultMap> StudentResultMaps { get; set; }

    public virtual DbSet<Subject> Subjects { get; set; }

    public virtual DbSet<Teacher> Teachers { get; set; }

    public virtual DbSet<TeacherAttechment> TeacherAttechments { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<UserAttechment> UserAttechments { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("server=DESKTOP-6O86VQ0\\MSSQLSERVER01;database=SEM-6-DB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True;Encrypt=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AddressArea>(entity =>
        {
            entity.HasKey(e => e.AreaId).HasName("PK_AREA_MASTER");

            entity.ToTable("Address_area");

            entity.Property(e => e.AreaId).HasColumnName("AREA_ID");
            entity.Property(e => e.AreaName)
                .HasMaxLength(50)
                .HasColumnName("AREA_NAME");
            entity.Property(e => e.CityId).HasColumnName("CITY_ID");
            entity.Property(e => e.Pincode)
                .HasMaxLength(10)
                .HasColumnName("PINCODE");
            entity.Property(e => e.Remark)
                .HasMaxLength(512)
                .HasColumnName("REMARK");
        });

        modelBuilder.Entity<City>(entity =>
        {
            entity.HasKey(e => e.CityId).HasName("PK_MASTER_CITY");

            entity.ToTable("City");

            entity.Property(e => e.CityId).HasColumnName("CITY_ID");
            entity.Property(e => e.CityName)
                .HasMaxLength(50)
                .HasColumnName("CITY_NAME");
            entity.Property(e => e.StateId).HasColumnName("STATE_ID");
        });

        modelBuilder.Entity<ExamShedual>(entity =>
        {
            entity.ToTable("ExamShedual");

            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.EndDate).HasColumnType("smalldatetime");
            entity.Property(e => e.StartDate).HasColumnType("smalldatetime");
        });

        modelBuilder.Entity<ExamShedualAttechement>(entity =>
        {
            entity.ToTable("ExamShedualAttechement");

            entity.Property(e => e.AttechemetUrl).HasColumnName("attechemetURL");
            entity.Property(e => e.CreatedById).HasColumnName("createdById");
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
        });

        modelBuilder.Entity<FeesPayment>(entity =>
        {
            entity.ToTable("FeesPayment");

            entity.Property(e => e.CreatedBy).HasColumnName("createdBy");
            entity.Property(e => e.CreatedDate)
                .HasColumnType("datetime")
                .HasColumnName("createdDate");
            entity.Property(e => e.FeesAmount).HasColumnType("numeric(18, 0)");
            entity.Property(e => e.FeesSchedualId).HasMaxLength(50);
            entity.Property(e => e.PaymentType).HasMaxLength(50);
        });

        modelBuilder.Entity<FessAmount>(entity =>
        {
            entity.ToTable("FessAmount");

            entity.Property(e => e.CreatedDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<Gallary>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Gallery");

            entity.ToTable("Gallary");

            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Date).HasColumnType("smalldatetime");
            entity.Property(e => e.Title).HasMaxLength(50);
        });

        modelBuilder.Entity<Holiday>(entity =>
        {
            entity.ToTable("Holiday");

            entity.Property(e => e.CreatedDate).HasColumnType("datetime");
            entity.Property(e => e.EndDate).HasColumnType("smalldatetime");
            entity.Property(e => e.HolidayName)
                .HasMaxLength(100)
                .HasColumnName("holidayName");
            entity.Property(e => e.StartDate).HasColumnType("smalldatetime");
        });

        modelBuilder.Entity<NoticeBoard>(entity =>
        {
            entity.ToTable("NoticeBoard");

            entity.Property(e => e.CreatedDate).HasColumnType("datetime");
            entity.Property(e => e.EndDate).HasColumnType("datetime");
            entity.Property(e => e.NoticeDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<Result>(entity =>
        {
            entity.Property(e => e.Decision)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("decision");
            entity.Property(e => e.Grad)
                .HasMaxLength(10)
                .IsFixedLength();
            entity.Property(e => e.Persantage).HasColumnType("decimal(18, 0)");
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.ModifiedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Title)
                .IsRequired()
                .HasMaxLength(100);
        });

        modelBuilder.Entity<Standard>(entity =>
        {
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Name).HasMaxLength(50);
        });

        modelBuilder.Entity<State>(entity =>
        {
            entity.HasKey(e => e.StateId).HasName("PK_MASTER_STATE");

            entity.Property(e => e.StateId).HasColumnName("STATE_ID");
            entity.Property(e => e.Remark)
                .HasMaxLength(512)
                .HasColumnName("REMARK");
            entity.Property(e => e.StateName)
                .HasMaxLength(50)
                .HasColumnName("STATE_NAME");
        });

        modelBuilder.Entity<Student>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Student");

            entity.Property(e => e.BirthDate).HasColumnType("smalldatetime");
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Div).HasMaxLength(50);
            entity.Property(e => e.EmailAddress).HasMaxLength(100);
            entity.Property(e => e.FatherName).HasMaxLength(50);
            entity.Property(e => e.FatherphoneNo).HasMaxLength(50);
            entity.Property(e => e.FirstName).HasMaxLength(50);
            entity.Property(e => e.JoiningDate).HasColumnType("smalldatetime");
            entity.Property(e => e.LastName).HasMaxLength(50);
            entity.Property(e => e.MiddleName).HasMaxLength(50);
            entity.Property(e => e.ModifiedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.MotherName).HasMaxLength(50);
            entity.Property(e => e.PhoneNo).HasMaxLength(50);
        });

        modelBuilder.Entity<StudentAttechment>(entity =>
        {
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
        });

        modelBuilder.Entity<StudentResultMap>(entity =>
        {
            entity.ToTable("StudentResultMap");

            entity.Property(e => e.CreatedDate).HasColumnType("datetime");
            entity.Property(e => e.S1id).HasColumnName("S1Id");
            entity.Property(e => e.S1tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S1TMarks");
            entity.Property(e => e.S2id).HasColumnName("S2Id");
            entity.Property(e => e.S2tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S2TMarks");
            entity.Property(e => e.S3id).HasColumnName("S3Id");
            entity.Property(e => e.S3tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S3TMarks");
            entity.Property(e => e.S4id).HasColumnName("S4Id");
            entity.Property(e => e.S4tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S4TMarks");
            entity.Property(e => e.S5id).HasColumnName("S5Id");
            entity.Property(e => e.S5tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S5TMarks");
            entity.Property(e => e.S6id).HasColumnName("S6Id");
            entity.Property(e => e.S6tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S6TMarks");
            entity.Property(e => e.S7id).HasColumnName("S7Id");
            entity.Property(e => e.S7tmarks)
                .HasMaxLength(10)
                .IsFixedLength()
                .HasColumnName("S7TMarks");
        });

        modelBuilder.Entity<Subject>(entity =>
        {
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.ModifiedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Name).HasMaxLength(100);
            entity.Property(e => e.Standards).HasMaxLength(50);
        });

        modelBuilder.Entity<Teacher>(entity =>
        {
            entity.ToTable("Teacher");

            entity.Property(e => e.BirthDate).HasColumnType("smalldatetime");
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.EmailAddress).HasMaxLength(100);
            entity.Property(e => e.FirstName).HasMaxLength(50);
            entity.Property(e => e.JoiningDate).HasColumnType("smalldatetime");
            entity.Property(e => e.LastName).HasMaxLength(50);
            entity.Property(e => e.MiddleName).HasMaxLength(50);
            entity.Property(e => e.ModifiedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.Password).IsRequired();
            entity.Property(e => e.PhoneNo).HasMaxLength(50);
            entity.Property(e => e.StandardId).HasMaxLength(50);
            entity.Property(e => e.SubId).HasMaxLength(50);
        });

        modelBuilder.Entity<TeacherAttechment>(entity =>
        {
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.Property(e => e.BirthDate).HasColumnType("smalldatetime");
            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.EmailAddress).HasMaxLength(100);
            entity.Property(e => e.EmpCode).HasMaxLength(50);
            entity.Property(e => e.FirstName).HasMaxLength(50);
            entity.Property(e => e.JoiningDate).HasColumnType("smalldatetime");
            entity.Property(e => e.LastName).HasMaxLength(50);
            entity.Property(e => e.MiddleName).HasMaxLength(50);
            entity.Property(e => e.ModifiedDate).HasColumnType("smalldatetime");
            entity.Property(e => e.PhoneNo).HasMaxLength(50);
        });

        modelBuilder.Entity<UserAttechment>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_AdminAttechments");

            entity.Property(e => e.CreatedDate).HasColumnType("smalldatetime");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

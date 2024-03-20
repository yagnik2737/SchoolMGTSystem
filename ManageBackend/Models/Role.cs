using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Role
{
    public int Id { get; set; }

    public string Title { get; set; }
        
    public string Description { get; set; }

    public bool? IsActive { get; set; }

    public long? CreatedById { get; set; }

    public DateTime? CreatedDate { get; set; }

    public long? ModifiedById { get; set; }

    public DateTime? ModifiedDate { get; set; }
}

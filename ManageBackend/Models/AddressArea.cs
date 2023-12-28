using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class AddressArea
{
    public int AreaId { get; set; }

    public int? CityId { get; set; }

    public string AreaName { get; set; }

    public string Pincode { get; set; }

    public string Remark { get; set; }
}

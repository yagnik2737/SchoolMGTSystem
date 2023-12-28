using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class City
{
    public int CityId { get; set; }

    public int? StateId { get; set; }

    public string CityName { get; set; }

    public string StdCode { get; set; }

    public string Remark { get; set; }
}

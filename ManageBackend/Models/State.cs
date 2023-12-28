using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class State
{
    public int StateId { get; set; }

    public string StateName { get; set; }

    public string Remark { get; set; }
}

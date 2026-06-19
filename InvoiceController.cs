
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace BuggyApp.Controllers
{
    [ApiController]
    [Route("api/invoice")]
    public class InvoiceController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetInvoice()
        {
            List<Item> items = new List<Item>
            {
                new Item { name = "Widget", price = 19.99 },
                new Item { name = "Service fee", price = 5.00 },
                new Item { name = "Shipping", price = 7.50 }
            };

            return Ok(new { items });
        }

        public class Item
        {
            public string name { get; set; } = string.Empty;
            public double price { get; set; }
        }
    }
}

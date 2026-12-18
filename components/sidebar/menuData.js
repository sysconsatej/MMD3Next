// components/sidebar/menuData.js
// Parent items can specify an `icon` string: "home" | "cube" | "file" | "inbox" | "chart"

import { getUserByCookies } from "@/utils";

// Only parent level renders icons; children render text-only.
const userData = getUserByCookies();

export const navItems = [
  { name: "Home", href: "/home", icon: "home", isShow: true },
  {
    name: "Menu Access",
    href: "/menu-access",
    isShow: false,
    icon: "access",
  },
  {
    name: "Master",
    icon: "cube",
    isShow: false,
    submenu: [
      { name: "Company", href: "/master/company/list", isShow: false },
      {
        name: "Container Size",
        href: "/master/containerSize/list",
        isShow: false,
      },
      {
        name: "Container Status",
        href: "/master/containerStatus/list",
        isShow: false,
      },
      {
        name: "Container Type",
        href: "/master/containerType/list",
        isShow: false,
      },
      { name: "CFS", href: "/master/cfs/list", isShow: false },
      { name: "Empty Depot", href: "/master/depot/list", isShow: false },
      { name: "ISO Code", href: "/master/isoCode/list", isShow: false },
      { name: "HAZ Details", href: "/master/imo/list", isShow: false },
      { name: "Item Type", href: "/master/itemType/list", isShow: false },
      { name: "Cargo Type", href: "/master/cargoType/list", isShow: false },
      { name: "Country", href: "/master/country/list", isShow: false },
      { name: "State", href: "/master/state/list", isShow: false },
      { name: "City", href: "/master/city/list", isShow: false },
      { name: "Vessel", href: "/master/vessel/list", isShow: false },
      { name: "Voyage Route", href: "/master/voyageRoute/list", isShow: false },
      { name: "Voyage", href: "/master/voyage/list", isShow: false },
      { name: "Port", href: "/master/port/list", isShow: false },
      { name: "Terminal", href: "/master/terminal/list", isShow: false },
      { name: "Dpd", href: "/master/dpd/list", isShow: false },
      {
        name: "Type Of Company",
        href: "/master/typeOfCompany/list",
        isShow: false,
      },
      { name: "Package Type", href: "/master/packageType/list", isShow: false },
      { name: "User", href: "/master/user/list", isShow: false },
      { name: "Unit", href: "/master/unit/list", isShow: false },
      { name: "Unit Type", href: "/master/unitType/list", isShow: false },
      {
        name: "Mode Of Transport",
        href: "/master/modeOfTransport/list",
        isShow: false,
      },
      {
        name: "Movement Type",
        href: "/master/movementType/list",
        isShow: false,
      },
      {
        name: "Berth Agent",
        href: "/master/berthAgent/list",
        isShow: false,
      },
      {
        name: "Carrier Port",
        href: "/master/carrierPort/list",
        isShow: false,
      },
      {
        name: "SMTP Email Configuration",
        href: "/master/smtpEmailConfig/list",
        isShow: false,
      },

      {
        name: "Role",
        href: "/master/role/list",
        isShow: false,
      },
      {
        name: "Module Notes",
        href: "/master/moduleNotes/list",
        isShow: false,
      },
      {
        name: "Consignee CFS Mapping",
        href: "/master/consigneeCfsMapping/list",
        isShow: false,
      },
      {
        name: "Iso Code Line Mapping",
        href: "/master/isoCodeLineMapping/list",
        isShow: false,
      },
      {
        name: "Email Configuration",
        href: "/master/moduleEmailRecipient/list",
        isShow: false,
      },
      {
        name: "Module Attachment",
        href: "/master/moduleAttachment/list",
        isShow: false,
      },
      {
        name: "Terms and Conditions",
        href: "/master/termsAndCondition/list",
        isShow: false,
      },
    ],
  },

  {
    name: "BL",
    icon: "file",
    isShow: false,
    submenu: [
      {
        name: "HBL",
        href: "/bl/hbl/list",
        isShow: false,
      },
      {
        name: "HBL Upload",
        href: "/bl/hbl/upload",
        isShow: false,
      },
      {
        name: "HBL Track",
        href: "/bl/hbl/linerSearch",
        isShow: false,
      },
      {
        name: "MBL",
        href: "/bl/mbl/list",
        isShow: false,
      },
      {
        name: "MBL Upload",
        href: "/bl/mbl/upload",
        isShow: false,
      },
      {
        name: "CFS Request",
        href: "/bl/cfs-request/list",
        isShow: false,
      },
      {
        name: "CFS Track",
        href: "/bl/cfs-request/liner",
        isShow: false,
      },
      {
        name: "Update CSN",
        href: "/bl/updateCsn/list",
        isShow: false,
      },
      {
        name: "Track Update CSN",
        href: "/bl/updateCsn/liner",
        isShow: false,
      },
    ],
  },

  {
    name: "Invoice",
    icon: "inbox",
    isShow: false,
    submenu: [
      // { name: "Invoice Request", href: "/invoice/invoiceRequest/list" },
      {
        name: "Invoices Release",
        href: "/invoice/invoiceRelease/list",
        isShow: false,
      },
      {
        name: "Invoice Payment",
        href: "/invoice/invoicePayment/list",
        isShow: false,
      },
      // { name: "Invoice Upload", href: "/invoice/invoiceUpload/list" },
      {
        name: "Invoice Request",
        href: "/invoice/invoiceRequest/list",
        isShow: false,
      },
      {
        name: "Bulk Invoice Upload",
        href: "/invoice/pdf-extractor",
        isShow: false,
      },
      {
        name: "BL Hold",
        href: "/blPartyHold",
        isShow: false,
      },
      {
        name: "Do Request",
        href: "/invoice/doRequest/list",
        isShow: false,
      },
      {
        name: "Do Track",
        href: "/invoice/doRequest/liner",
        isShow: false,
      },
      {
        name: "Do Search",
        href: "/invoice/doRequest/cfsTrack",
        isShow: false,
      },
      {
        name: "Do Generate",
        href: "/invoice/doUpdate/list",
        isShow: false,
      },
      {
        name: "Receipt",
        href: "/invoice/blReceipt/list",
        isShow: false,
      },
    ],
  },
  {
    name: "Payment",
    icon: "wallet",
    isShow: false,
    submenu: [
      {
        name: "Payment Confirmation",
        href: "/payment/paymentConfirmation/list",
        isShow: false,
      },
    ],
  },
  // {
  //   name: "Uploads",
  //   icon: "file",
  //   href: "/upload",
  //   isShow: true,
  // },

  {
    name: "Reports",
    icon: "chart",
    href: "/reports",
    isShow: false,
    submenu: [
      {
        name: "Import Advance List(Excel)",
        href: "/reports/customAndPort/importAdvanceListExcel",
        isShow: false,
      },
      {
        name: "Import Advance List(CSV)",
        href: "/reports/customAndPort/importAdvanceListCsv",
        isShow: false,
      },
      {
        name: "Import Advance List(Text)",
        href: "/reports/customAndPort/importAdvanceListText",
        isShow: false,
      },
      {
        name: "IGM EDI 1.5",
        href: "/reports/customAndPort/igmEdi",
        isShow: false,
      },
      {
        name: "IGM REPORT FORM III",
        href: "/reports/customAndPort/igmReportForm",
        isShow: false,
      },
      {
        name: "SCMTR-SAM",
        href: "/reports/customAndPort/scmtrSam",
        isShow: false,
      },
      {
        name: "SCMTR-SEI",
        href: "/reports/customAndPort/scmtrSei",
        isShow: false,
      },
      {
        name: "SCMTR-CSN",
        href: "/reports/customAndPort/scmtrCsn",
        isShow: false,
      },
      {
        name: "Pre CAN",
        href: "/reports/customAndPort/preCan",
        isShow: false,
      },
      {
        name: "Post CAN",
        href: "/reports/customAndPort/postCan",
        isShow: false,
      },
      {
        name: "Update CFS DPD",
        href: "/reports/customAndPort/updateCfsDpd",
        isShow: false,
      },
      {
        name: "Update Line No",
        href: "/reports/customAndPort/updateLineNumber",
        isShow: false,
      },
      {
        name: "Invoice Request Report Customer",
        href: "/reports/customAndPort/invoiceRegisterCustomer",
        isShow: false,
      },
      {
        name: "instantDoReport",
        href: "/reports/customAndPort/instantDoReport",
        isShow: false,
      },
      {
        name: "Invoice Request Report Liner",
        href: "/reports/customAndPort/invoiceRegisterLiner",
        isShow: false,
      },
      // {
      //   name: "Update Vessel/Voyage",
      //   href: "/reports/customAndPort/updateVesselVoyage",
      //   isShow: false,
      // },
      {
        name: "DO Register",
        href: "/reports/customAndPort/doRegister",
        isShow: false,
      },
      {
        name: "Shipping Bill",
        href: "/reports/customAndPort/shippingBill",
        isShow: false,
      },
      // {
      //   name: "DO Confirm Report",
      //   href: "/reports/customAndPort/doConfirmReport",
      //   isShow: false,
      // },
      // {
      //   name: "Invoice Conversion Report",
      //   href: "/reports/customAndPort/invoiceConversionReport",
      //   isShow: false,
      // },
      // {
      //   name: "Invoice Request",
      //   href: "/reports/customAndPort/invoiceRequest",
      //   isShow: false,
      // },
      // {
      //   name: "Receipt",
      //   href: "/reports/customAndPort/receipt",
      //   isShow: false,
      // },
      // {
      //   name: "Released DO",
      //   href: "/reports/customAndPort/releasedDoShipper",
      //   isShow: false,
      // },
      // {
      //   name: "Un Released DO",
      //   href: "/reports/customAndPort/unReleasedDo",
      //   isShow: false,
      // },
      // {
      //   name: "Uploads",
      //   icon: "file",
      //   href: "/upload",
      //   isShow: false,
      // },

      // {
      //   name: "HBL",
      //   href: "/reports/customAndPort/hbl",
      //   isShow: false,
      // },
      {
        name: "Vessel Summary Report",
        href: "/reports/customAndPort/vesselSummaryReport",
        isShow: false,
      },
      {
        name: "Igm Generation Audit Report",
        href: "/reports/customAndPort/igmGenerationAuditReport",
        isShow: false,
      },
      // {
      //   name: "All Payments",
      //   href: "/reports/customAndPort/allPayments",
      //   isShow: false,
      // },
      // {
      //   name: "DO Confirm Report",
      //   href: "/reports/customAndPort/doConfirmReport",
      //   isShow: false,
      // },
      // {
      //   name: "Invoice Report",
      //   href: "/reports/customAndPort/invoiceReport",
      //   isShow: false,
      // },
      // {
      //   name: "Pending Invoice",
      //   href: "/reports/customAndPort/pendingInvoices",
      //   isShow: false,
      // },
      // {
      //   name: "Released DO",
      //   href: "/reports/customAndPort/releasedDo",
      //   isShow: false,
      // },
      {
        name: "Pending DO",
        href: "/reports/customAndPort/pendingDo",
        isShow: false,
      },
      {
        name: "CFS DPD ICD",
        href: "/reports/customAndPort/cfsDpdIcd",
        isShow: false,
      },

      {
        name: "Slab Wise Report",
        href: "/reports/customAndPort/slabWiseReport",
        isShow: false,
      },
      {
        name: "Released DO Tat",
        href: "/reports/customAndPort/releaseddotat",
        isShow: false,
      },
      {
        name: "Manifest BL Register",
        href: "/reports/customAndPort/manifestBlRegister",
        isShow: false,
      },
      {
        name: "IGM REPORT FORM",
        href: "/reports/customAndPort/jobReport",
        isShow: false,
      },
      {
        name: "Bulk Update Line No",
        href: "/reports/customAndPort/bulkUpdateLineNo",
        isShow: false,
      },
      {
        name: "Container Report",
        href: "/reports/customAndPort/containerReport",
        isShow: false,
      },
      {
        name: "SCMT Report",
        href: "/reports/customAndPort/scmtReport",
        isShow: false,
      },
      {
        name: "CFS/DPD/ICD",
        href: "/reports/customAndPort/cfsRequestRegister",
        isShow: false,
      },
      {
        name: "Customer CFS Request",
        href: "/reports/customAndPort/cfsRequestCustomerRegister",
        isShow: false,
      },
      {
        name: "Do Report",
        href: "/reports/customAndPort/doReports",
        isShow: false,
      },
      {
        name: "Forwarder CSN",
        href: "/reports/customAndPort/blCsn",
        isShow: false,
      },
      {
        name: "DO Request Customer Report",
        href: "/reports/customAndPort/doRequestCustomerRegister",
        isShow: false,
      },
      {
        name: "HBL Request Customer Report",
        href: "/reports/customAndPort/hblRequestCustomerRegister",
        isShow: false,
      },
      {
        name: "HBL Request Liner Report",
        href: "/reports/customAndPort/hblRequestLinerRegister",
        isShow: false,
      },
      {
        name: "Customer Payment Register",
        href: "/reports/customAndPort/customerPaymentRegister",
        isShow: false,
      },
      {
        name: "Liner Payment Register",
        href: "/reports/customAndPort/linerPaymentRegister",
        isShow: false,
      },
      {
        name: "SCMTR-CSN Customer",
        href: "/reports/customAndPort/scmtrCsnCustomer",
        isShow: false,
      },
      {
        name: "Cargo Arrival Notice (Advertisement)",
        href: "/reports/customAndPort/cargoArrivalNotice",
        isShow: false,
      },
      {
        name: "Invoice Tat Report",
        href: "/reports/customAndPort/invoiceTat",
        isShow: false,
      },
      {
        name: "Invoice Conversion Report",
        href: "/reports/customAndPort/invoiceConversionReport",
        isShow: false,
      },
      {
        name: "Invoice Pending Register Customer",
        href: "/reports/customAndPort/invoicePending",
        isShow: false,
      },
      {
        name: "Job Order",
        href: "/reports/customAndPort/jobOrder",
        isShow: false,
      },
      {
        name: "CFS Job Order",
        href: "/reports/customAndPort/cfsJobOrder",
        isShow: false,
      },
      {
        name: "Forwarding Note",
        href: "/reports/customAndPort/forwardingNote",
        isShow: false,
      },
      {
        name: "Manifest Haz/Odc/Ref",
        href: "/reports/customAndPort/manifestHazOdcRefScp",
        isShow: false,
      },
      {
        name: "SCMTR-SCA",
        href: "/reports/customAndPort/scmtSda",
        isShow: false,
      },
      {
        name: "SCMTR-SAA",
        href: "/reports/customAndPort/scmtrSaa",
        isShow: false,
      },
    ],
  },
  {
    name: "Upload",
    icon: "Upload",
    href: "/upload",
    isShow: false,
    submenu: [
      {
        name: "UploadDPDParties",
        href: "/upload/UploadDPDParties",
        isShow: false,
      },
      {
        name: "Upload72HoursData",
        href: "/upload/Upload72HoursData",
        isShow: false,
      },
      {
        name: "Upload PCI Number",
        href: "/upload/uploadPCINumber",
        isShow: false,
      },
      {
        name: "Upload PCI Number Customer",
        href: "/upload/uploadPCINumberCustomer",
        isShow: false,
      },
    ],
  },
  {
    name: "Online check",
    icon: "verified",
    href: "/onlineCheckCsn",
    isShow: false,
    submenu: [
      {
        name: "Online Check-CSN",
        href: "/onlineCheck/onlineCheckCsn",
        isShow: false,
      },
      {
        name: "Online Check-CSN Customer",
        href: "/onlineCheck/onlineCheckCsnCustomer",
        isShow: false,
      },
      {
        name: "Online Check-IGM",
        href: "/onlineCheck/onlineCheckIgm",
        isShow: false,
      },
    ],
  },
];

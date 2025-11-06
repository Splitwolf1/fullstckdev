import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ClipboardCheck,
  Calendar,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  MapPin,
  Clock,
} from 'lucide-react';

export default function InspectorDashboard() {
  // Mock data
  const stats = {
    scheduledToday: { value: '6', status: '2 completed' },
    thisWeek: { value: '28', pending: '15 pending' },
    passRate: { value: '94%', trend: '+2.1%' },
    violations: { value: '8', status: '3 critical' },
  };

  const todayInspections = [
    {
      id: 'INS-701',
      type: 'Routine',
      target: 'Green Valley Farm',
      address: '123 Farm Road, Greenville',
      time: '9:00 AM',
      status: 'completed',
      result: 'pass',
      notes: 'All standards met. Excellent conditions.',
    },
    {
      id: 'INS-702',
      type: 'Follow-up',
      target: 'Sunrise Organics',
      address: '456 Organic Lane, Farmtown',
      time: '11:30 AM',
      status: 'completed',
      result: 'pass_warning',
      notes: 'Minor temperature control issue, documented.',
    },
    {
      id: 'INS-703',
      type: 'Routine',
      target: 'Fresh Fields Warehouse',
      address: '789 Storage St, Distribution Center',
      time: '2:00 PM',
      status: 'in_progress',
      result: null,
      notes: null,
    },
    {
      id: 'INS-704',
      type: 'Complaint',
      target: 'Quick Deliver Transport',
      address: '321 Logistics Blvd, City Center',
      time: '4:30 PM',
      status: 'scheduled',
      result: null,
      notes: null,
    },
  ];

  const recentViolations = [
    {
      id: 'VIO-501',
      facility: 'Harbor Fresh Market',
      type: 'Temperature Control',
      severity: 'critical',
      date: '2 days ago',
      status: 'follow_up_required',
    },
    {
      id: 'VIO-502',
      facility: 'Mountain Farm Co.',
      type: 'Documentation Missing',
      severity: 'minor',
      date: '3 days ago',
      status: 'resolved',
    },
    {
      id: 'VIO-503',
      facility: 'Valley Transport LLC',
      type: 'Cleanliness Standards',
      severity: 'moderate',
      date: '1 week ago',
      status: 'in_review',
    },
  ];

  const upcomingSchedule = [
    {
      date: 'Tomorrow',
      inspections: [
        { time: '8:00 AM', facility: 'Meadow View Farm', type: 'Routine' },
        { time: '10:30 AM', facility: 'Green Harvest Co.', type: 'Routine' },
        { time: '2:00 PM', facility: 'City Fresh Market', type: 'Random' },
      ],
    },
    {
      date: 'Wednesday',
      inspections: [
        { time: '9:00 AM', facility: 'Organic Valley Farm', type: 'Routine' },
        { time: '1:00 PM', facility: 'Fresh Express Logistics', type: 'Follow-up' },
      ],
    },
  ];

  const complianceStats = [
    { category: 'Temperature Control', pass: 95, fail: 5 },
    { category: 'Cleanliness', pass: 92, fail: 8 },
    { category: 'Documentation', pass: 88, fail: 12 },
    { category: 'Storage Conditions', pass: 97, fail: 3 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'scheduled':
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  };

  const getResultColor = (result: string | null) => {
    switch (result) {
      case 'pass':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'pass_warning':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'fail':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      default:
        return null;
    }
  };

  const getResultIcon = (result: string | null) => {
    switch (result) {
      case 'pass':
        return <CheckCircle className="h-4 w-4" />;
      case 'pass_warning':
        return <AlertTriangle className="h-4 w-4" />;
      case 'fail':
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getResultText = (result: string | null) => {
    switch (result) {
      case 'pass':
        return 'Passed';
      case 'pass_warning':
        return 'Pass w/ Warning';
      case 'fail':
        return 'Failed';
      default:
        return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      case 'moderate':
        return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
      case 'minor':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  };

  const getViolationStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'follow_up_required':
        return 'bg-red-100 text-red-800';
      case 'in_review':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Scheduled Today
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.scheduledToday.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.scheduledToday.status}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  This Week
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <ClipboardCheck className="h-4 w-4 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.thisWeek.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.thisWeek.pending}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Pass Rate
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.passRate.value}</div>
                <p className="text-xs text-green-600 mt-1 font-medium">{stats.passRate.trend} this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Active Violations
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.violations.value}</div>
                <p className="text-xs text-red-600 mt-1">{stats.violations.status}</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Inspections */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Today's Inspections</CardTitle>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayInspections.map((inspection) => (
                  <div
                    key={inspection.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-semibold text-gray-900">{inspection.id}</p>
                          <Badge className={getStatusColor(inspection.status)}>
                            {inspection.status.replace('_', ' ')}
                          </Badge>
                          {inspection.result && (
                            <Badge className={getResultColor(inspection.result)!}>
                              <span className="flex items-center gap-1">
                                {getResultIcon(inspection.result)}
                                {getResultText(inspection.result)}
                              </span>
                            </Badge>
                          )}
                          <Badge variant="outline">{inspection.type}</Badge>
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1">{inspection.target}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{inspection.address}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{inspection.time}</span>
                          </div>
                        </div>
                        {inspection.notes && (
                          <p className="text-sm text-gray-600 mt-2 italic">{inspection.notes}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {inspection.status === 'scheduled' && (
                        <Button variant="default" size="sm">
                          Start Inspection
                        </Button>
                      )}
                      {inspection.status === 'in_progress' && (
                        <Button variant="default" size="sm">
                          Continue Inspection
                        </Button>
                      )}
                      {inspection.status === 'completed' && (
                        <Button variant="outline" size="sm" className="gap-1">
                          <FileText className="h-3 w-3" />
                          View Report
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Violations & Schedule */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Violations */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Violations</CardTitle>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentViolations.map((violation) => (
                    <div
                      key={violation.id}
                      className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-gray-900">{violation.id}</p>
                            <Badge className={getSeverityColor(violation.severity)}>
                              {violation.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-700 font-medium">{violation.facility}</p>
                          <p className="text-sm text-gray-600 mt-1">{violation.type}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className={getViolationStatusColor(violation.status)}>
                              {violation.status.replace('_', ' ')}
                            </Badge>
                            <span className="text-xs text-gray-400">{violation.date}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSchedule.map((day, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900 mb-3">{day.date}</h4>
                      <div className="space-y-2">
                        {day.inspections.map((insp, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                          >
                            <div className="flex items-center gap-3">
                              <div className="text-sm font-medium text-gray-600 min-w-[70px]">
                                {insp.time}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{insp.facility}</p>
                                <Badge variant="outline" className="mt-1 text-xs">
                                  {insp.type}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Overview (Last 30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceStats.map((stat) => (
                  <div key={stat.category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{stat.category}</span>
                      <span className="text-sm text-gray-500">
                        {stat.pass}% Pass Rate
                      </span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600 rounded-full transition-all"
                        style={{ width: `${stat.pass}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <ClipboardCheck className="h-6 w-6" />
                  <span>New Inspection</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <FileText className="h-6 w-6" />
                  <span>View Reports</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <Calendar className="h-6 w-6" />
                  <span>Schedule</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2">
                  <AlertTriangle className="h-6 w-6" />
                  <span>Violations</span>
                </Button>
              </div>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}

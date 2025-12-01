import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function CustomDesignsManagement() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Custom Designs Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <p className="mb-2">Custom Designs Module</p>
            <p className="text-sm">Manage custom design requests and personalized hijab orders.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

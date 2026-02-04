import React, { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  TrendingUp,
  DollarSign,
  Coins,
  Percent,
  Save,
  RotateCcw,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface RateConfig {
  pointBuyingRate: number; // ₦ per point when buying
  pointSellingRate: number; // ₦ per point when selling immediately
  pointMaturingRate: number; // ₦ per point after 30 days
  referralBonus: number; // Points per referral
  registrationFee: number; // ₦ for registration
  contentUnlockCommission: number; // % commission on content unlock
  withdrawalMinimum: number; // Minimum withdrawal amount
  transactionFee: number; // % fee on transactions
}

const AdminRates = () => {
  const { toast } = useToast();
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [rates, setRates] = useState<RateConfig>({
    pointBuyingRate: 70,
    pointSellingRate: 50,
    pointMaturingRate: 100,
    referralBonus: 1,
    registrationFee: 1000,
    contentUnlockCommission: 20,
    withdrawalMinimum: 1000,
    transactionFee: 2,
  });

  const [originalRates] = useState<RateConfig>(rates);

  const handleChange = (field: keyof RateConfig, value: number) => {
    setRates(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Rates updated successfully",
        description: "All system rates have been updated",
      });
      setIsDirty(false);
    } catch (error) {
      toast({
        title: "Failed to save rates",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setRates(originalRates);
    setIsDirty(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Rates & Settings</h1>
          <p className="text-muted-foreground mt-1">Manage all platform rates and configurations</p>
        </div>

        {isDirty && (
          <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-warning flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-foreground">Unsaved changes</p>
              <p className="text-sm text-muted-foreground">You have pending changes. Save or reset them.</p>
            </div>
          </div>
        )}

        <Tabs defaultValue="points" className="space-y-6">
          <TabsList>
            <TabsTrigger value="points">Points System</TabsTrigger>
            <TabsTrigger value="monetization">Monetization</TabsTrigger>
            <TabsTrigger value="general">General Settings</TabsTrigger>
            <TabsTrigger value="history">Changes History</TabsTrigger>
          </TabsList>

          {/* Points System */}
          <TabsContent value="points">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Coins className="w-5 h-5" />
                    Point Rates
                  </CardTitle>
                  <CardDescription>Configure how points are valued</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="buyingRate">Buying Rate (₦ per point)</Label>
                    <Input
                      id="buyingRate"
                      type="number"
                      min="0"
                      step="1"
                      value={rates.pointBuyingRate}
                      onChange={(e) => handleChange("pointBuyingRate", parseInt(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Users pay this rate when buying points</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sellingRate">Immediate Selling Rate (₦ per point)</Label>
                    <Input
                      id="sellingRate"
                      type="number"
                      min="0"
                      step="1"
                      value={rates.pointSellingRate}
                      onChange={(e) => handleChange("pointSellingRate", parseInt(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Users receive this when selling instantly</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maturingRate">30-Day Matured Rate (₦ per point)</Label>
                    <Input
                      id="maturingRate"
                      type="number"
                      min="0"
                      step="1"
                      value={rates.pointMaturingRate}
                      onChange={(e) => handleChange("pointMaturingRate", parseInt(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Higher rate for users who wait 30 days</p>
                  </div>

                  <div className="bg-primary/10 rounded-lg p-4 mt-4">
                    <h4 className="font-medium text-foreground mb-2">Rate Spread Analysis</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Buying Premium:</span>
                        <span className="text-foreground">₦{(rates.pointBuyingRate - rates.pointSellingRate).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Matured Premium:</span>
                        <span className="text-success">₦{(rates.pointMaturingRate - rates.pointSellingRate).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Incentives
                  </CardTitle>
                  <CardDescription>Rewards and bonuses</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="referralBonus">Referral Bonus (points)</Label>
                    <Input
                      id="referralBonus"
                      type="number"
                      min="0"
                      step="0.1"
                      value={rates.referralBonus}
                      onChange={(e) => handleChange("referralBonus", parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Points earned per successful referral</p>
                  </div>

                  <div className="bg-success/10 rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-3">Referral Earnings Example</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">100 referrals × {rates.referralBonus} points</span>
                        <span className="font-medium text-foreground">{(100 * rates.referralBonus).toFixed(1)} pts</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-success/30">
                        <span className="text-muted-foreground">Value at 30-day rate</span>
                        <span className="font-medium text-success">₦{(100 * rates.referralBonus * rates.pointMaturingRate).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm p-3 bg-muted rounded-lg">
                    <p className="font-medium text-foreground mb-1">System Health</p>
                    <p className="text-xs text-muted-foreground">Spread: {((rates.pointBuyingRate / rates.pointSellingRate - 1) * 100).toFixed(1)}%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Monetization */}
          <TabsContent value="monetization">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Registration & Content
                  </CardTitle>
                  <CardDescription>Fees and commission settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="regFee">Registration Fee (₦)</Label>
                    <Input
                      id="regFee"
                      type="number"
                      min="0"
                      step="100"
                      value={rates.registrationFee}
                      onChange={(e) => handleChange("registrationFee", parseInt(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Charged to new users at signup</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="commission">Content Unlock Commission (%)</Label>
                    <Input
                      id="commission"
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={rates.contentUnlockCommission}
                      onChange={(e) => handleChange("contentUnlockCommission", parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Platform takes this % from content unlock earnings</p>
                  </div>

                  <div className="bg-primary/10 rounded-lg p-4 mt-4">
                    <h4 className="font-medium text-foreground mb-2">Commission Example</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>User receives from ₦1,000 unlock:</span>
                        <span className="text-foreground">₦{(1000 * (1 - rates.contentUnlockCommission / 100)).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform keeps:</span>
                        <span className="text-primary">₦{(1000 * rates.contentUnlockCommission / 100).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Percent className="w-5 h-5" />
                    Withdrawals
                  </CardTitle>
                  <CardDescription>Withdrawal and transaction settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="minWithdraw">Minimum Withdrawal (₦)</Label>
                    <Input
                      id="minWithdraw"
                      type="number"
                      min="0"
                      step="100"
                      value={rates.withdrawalMinimum}
                      onChange={(e) => handleChange("withdrawalMinimum", parseInt(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Minimum amount users can withdraw at once</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="txnFee">Transaction Fee (%)</Label>
                    <Input
                      id="txnFee"
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={rates.transactionFee}
                      onChange={(e) => handleChange("transactionFee", parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Fee on each transaction (buy/sell/withdrawal)</p>
                  </div>

                  <div className="bg-destructive/10 rounded-lg p-4 mt-4">
                    <h4 className="font-medium text-foreground mb-2">Withdrawal Example</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Withdrawal amount:</span>
                        <span className="text-foreground">₦5,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transaction fee ({rates.transactionFee}%):</span>
                        <span className="text-destructive">-₦{(5000 * rates.transactionFee / 100).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-destructive/30">
                        <span>User receives:</span>
                        <span className="text-foreground font-medium">₦{(5000 * (1 - rates.transactionFee / 100)).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Platform Settings</CardTitle>
                <CardDescription>Global configuration options</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">Current Configuration</h4>
                    <div className="text-sm space-y-1 text-muted-foreground">
                      <p>✓ Registration payment enabled</p>
                      <p>✓ User content upload enabled</p>
                      <p>✓ Points trading system active</p>
                      <p>✓ Referral program active</p>
                      <p>✓ Advanced recitation checker enabled</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Rate Changes History</CardTitle>
                <CardDescription>Track all rate modifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: "2/4/2026", admin: "Admin", change: "Registration fee updated to ₦1,000" },
                    { date: "1/4/2026", admin: "Admin", change: "Point buying rate changed to ₦70" },
                    { date: "30/3/2026", admin: "Admin", change: "Commission rate set to 20%" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 p-3 bg-muted rounded-lg">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">{item.change}</p>
                        <p className="text-xs text-muted-foreground">{item.date} • by {item.admin}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex gap-3 sticky bottom-4 bg-background/95 p-4 rounded-lg border">
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={!isDirty || isSaving}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Changes
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isDirty || isSaving}
            className="ml-auto"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminRates;

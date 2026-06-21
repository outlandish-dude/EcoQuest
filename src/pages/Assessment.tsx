import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useCarbonStore } from '../store/carbonStore';
import { useUserStore } from '../store/userStore';
import { useActivityStore } from '../store/activityStore';
import { getDefaultInputs } from '../lib/carbon/calculator';

export const Assessment = () => {
  const navigate = useNavigate();
  const { setInputs, runCalculation } = useCarbonStore();
  const { unlockBadge } = useUserStore();
  const { logActivity } = useActivityStore();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(getDefaultInputs());

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      setInputs(formData);
      runCalculation();
      unlockBadge('first_assessment');
      
      logActivity({
        type: 'assessment_completed',
        title: 'Assessment Completed',
        detail: 'Calculated baseline carbon footprint',
        icon: '🌱'
      });

      navigate('/results');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let processedValue: string | number | boolean = value;
    if (type === 'number' || type === 'range') {
      processedValue = Number(value);
    } else if (type === 'checkbox') {
      processedValue = (e.target as HTMLInputElement).checked;
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Detailed Carbon Assessment</h1>
        <p className="text-slate-400">Answer these questions to create your Green Twin profile.</p>
      </div>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4, 5, 6].map(s => (
          <div key={s} className="progress-bar flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
            <div className={`h-full bg-eco-500 transition-all ${step >= s ? 'w-full' : 'w-0'}`}></div>
          </div>
        ))}
      </div>

      <Card glow className="p-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 1: Transportation</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Primary Transport Mode</label>
                <select name="primaryTransportMode" value={formData.primaryTransportMode} onChange={handleChange} className="input-eco w-full">
                  <option value="none">Walk / Cycle / None</option>
                  <option value="car">Car</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="bus">Public Bus</option>
                  <option value="metro">Metro / Train</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block">Daily Commute Distance (km): {formData.commuteDistanceKm} km</label>
                <input type="range" name="commuteDistanceKm" min="0" max="100" value={formData.commuteDistanceKm} onChange={handleChange} className="w-full accent-eco-500" />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block">Commute Days Per Week: {formData.commuteDaysPerWeek}</label>
                <input type="range" name="commuteDaysPerWeek" min="0" max="7" value={formData.commuteDaysPerWeek} onChange={handleChange} className="w-full accent-eco-500" />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Car Fuel Type</label>
                <select name="carFuelType" value={formData.carFuelType} onChange={handleChange} className="input-eco w-full">
                  <option value="none">No Car</option>
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="electric">Electric</option>
                </select>
              </div>

              {formData.carFuelType !== 'none' && (
                <Input label="Car Mileage (L/100km)" type="number" name="carMileage" min="1" max="30" value={formData.carMileage} onChange={handleChange} />
              )}

              <Input label="Motorcycle travel per week (km)" type="number" name="motorcycleKmPerWeek" min="0" value={formData.motorcycleKmPerWeek} onChange={handleChange} />
              <Input label="Bus travel per week (km)" type="number" name="busKmPerWeek" min="0" value={formData.busKmPerWeek} onChange={handleChange} />
              <Input label="Metro travel per week (km)" type="number" name="metroKmPerWeek" min="0" value={formData.metroKmPerWeek} onChange={handleChange} />
              <Input label="Ride-sharing frequency (trips per week)" type="number" name="rideSharingTripsPerWeek" min="0" value={formData.rideSharingTripsPerWeek} onChange={handleChange} />
              <Input label="Domestic flights per year" type="number" name="domesticFlightsPerYear" min="0" value={formData.domesticFlightsPerYear} onChange={handleChange} />
              <Input label="International flights per year" type="number" name="internationalFlightsPerYear" min="0" value={formData.internationalFlightsPerYear} onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 2: Home Energy</h2>
            <div className="space-y-4">
              <Input label="Monthly Electricity Bill ($)" type="number" name="electricityBill" min="0" value={formData.electricityBill} onChange={handleChange} />
              <Input label="Monthly Electricity Consumption (kWh)" type="number" name="electricityKwhPerMonth" min="0" value={formData.electricityKwhPerMonth} onChange={handleChange} />
              <Input label="Number of AC Units" type="number" name="acUnitsCount" min="0" value={formData.acUnitsCount} onChange={handleChange} />
              <Input label="AC Usage Hours/Day" type="number" name="acUsageHoursPerDay" min="0" max="24" value={formData.acUsageHoursPerDay} onChange={handleChange} />
              <Input label="Refrigerator Count" type="number" name="refrigeratorCount" min="0" value={formData.refrigeratorCount} onChange={handleChange} />
              <Input label="Washing Machine Loads/Week" type="number" name="washingMachineLoadsPerWeek" min="0" value={formData.washingMachineLoadsPerWeek} onChange={handleChange} />
              <Input label="Dryer Loads/Week" type="number" name="dryerLoadsPerWeek" min="0" value={formData.dryerLoadsPerWeek} onChange={handleChange} />
              <Input label="Water Heater Usage (Mins/Day)" type="number" name="waterHeaterMinsPerDay" min="0" value={formData.waterHeaterMinsPerDay} onChange={handleChange} />
              
              <div className="flex items-center gap-3">
                <input type="checkbox" id="hasSolarPanels" name="hasSolarPanels" checked={formData.hasSolarPanels} onChange={(e) => setFormData(prev => ({ ...prev, hasSolarPanels: e.target.checked }))} className="w-5 h-5 rounded accent-eco-500 bg-surface-elevated border-surface-border text-eco-500 focus:ring-0 focus:ring-offset-0" />
                <label htmlFor="hasSolarPanels" className="text-sm font-medium text-slate-300 cursor-pointer">Solar panels installed?</label>
              </div>

              <Input label="Household Size (People)" type="number" name="householdSize" min="1" value={formData.householdSize} onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 3: Food</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Diet Category</label>
                <select name="dietCategory" value={formData.dietCategory} onChange={handleChange} className="input-eco w-full">
                  <option value="vegetarian">Vegetarian</option>
                  <option value="eggetarian">Eggetarian</option>
                  <option value="non_vegetarian">Non-Vegetarian</option>
                </select>
              </div>

              {formData.dietCategory === 'non_vegetarian' && (
                <>
                  <Input label="Red Meat Meals / Week" type="number" name="redMeatMealsPerWeek" min="0" value={formData.redMeatMealsPerWeek} onChange={handleChange} />
                  <Input label="Chicken Meals / Week" type="number" name="chickenMealsPerWeek" min="0" value={formData.chickenMealsPerWeek} onChange={handleChange} />
                  <Input label="Fish Meals / Week" type="number" name="fishMealsPerWeek" min="0" value={formData.fishMealsPerWeek} onChange={handleChange} />
                </>
              )}

              <Input label="Dairy Servings / Day" type="number" name="dairyServingsPerDay" min="0" value={formData.dairyServingsPerDay} onChange={handleChange} />
              
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Packaged Food Consumption</label>
                <select name="packagedFoodConsumption" value={formData.packagedFoodConsumption} onChange={handleChange} className="input-eco w-full">
                  <option value="low">Low (mostly fresh ingredients)</option>
                  <option value="medium">Medium (balanced)</option>
                  <option value="high">High (lots of snacks/packaged meals)</option>
                </select>
              </div>

              <Input label="Food Delivery Frequency (orders/week)" type="number" name="foodDeliveryOrdersPerWeek" min="0" value={formData.foodDeliveryOrdersPerWeek} onChange={handleChange} />
              
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Food Waste Frequency</label>
                <select name="foodWasteLevel" value={formData.foodWasteLevel} onChange={handleChange} className="input-eco w-full">
                  <option value="low">Low (rarely throw food away)</option>
                  <option value="medium">Medium (some leftovers discarded)</option>
                  <option value="high">High (frequently discard expired/leftover food)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 4: Shopping Habits</h2>
            <div className="space-y-4">
              <Input label="Online Orders per Month" type="number" name="onlineOrdersPerMonth" min="0" value={formData.onlineOrdersPerMonth} onChange={handleChange} />
              <Input label="New Clothes Purchased per Month" type="number" name="clothingItemsPerMonth" min="0" value={formData.clothingItemsPerMonth} onChange={handleChange} />
              <Input label="Electronics Purchased Yearly" type="number" name="electronicsPerYear" min="0" value={formData.electronicsPerYear} onChange={handleChange} />
              
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Fast Fashion Usage</label>
                <select name="fastFashionUsage" value={formData.fastFashionUsage} onChange={handleChange} className="input-eco w-full">
                  <option value="never">Never buy fast fashion</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="always">Frequently buy fast fashion brands</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block">Local Shopping Percentage: {formData.localShoppingPercent}%</label>
                <input type="range" name="localShoppingPercent" min="0" max="100" value={formData.localShoppingPercent} onChange={handleChange} className="w-full accent-eco-500" />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 5: Waste</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Recycling Habit</label>
                <select name="recyclingHabit" value={formData.recyclingHabit} onChange={handleChange} className="input-eco w-full">
                  <option value="never">Never recycle</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="always">Always recycle sorting properly</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Composting Habits</label>
                <select name="compostingHabit" value={formData.compostingHabit} onChange={handleChange} className="input-eco w-full">
                  <option value="never">Never compost food/garden waste</option>
                  <option value="sometimes">Sometimes compost</option>
                  <option value="always">Compost all organic waste</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Single-use Plastic Usage</label>
                <select name="plasticUsage" value={formData.plasticUsage} onChange={handleChange} className="input-eco w-full">
                  <option value="low">Low (mostly zero plastic)</option>
                  <option value="medium">Medium</option>
                  <option value="high">High (lots of plastic packaging/bottles)</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Reusable Products Usage (Bottles, Bags, etc.)</label>
                <select name="reusableProductsUsage" value={formData.reusableProductsUsage} onChange={handleChange} className="input-eco w-full">
                  <option value="never">Never use reusable alternatives</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="always">Always carry my own bag/bottle</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-6">Step 6: Digital Footprint</h2>
            <div className="space-y-4">
              <Input label="Daily Video Streaming (Hours)" type="number" name="streamingHoursPerDay" min="0" max="24" value={formData.streamingHoursPerDay} onChange={handleChange} />
              <Input label="Daily Gaming (Hours)" type="number" name="gamingHoursPerDay" min="0" max="24" value={formData.gamingHoursPerDay} onChange={handleChange} />
              <Input label="Cloud Storage Used (GB)" type="number" name="cloudStorageGb" min="0" value={formData.cloudStorageGb} onChange={handleChange} />
              <Input label="Weekly Video Conferencing (Hours)" type="number" name="videoConferencingHoursPerWeek" min="0" value={formData.videoConferencingHoursPerWeek} onChange={handleChange} />
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          {step > 1 ? (
            <Button variant="outline" onClick={handleBack}>Back</Button>
          ) : <div></div>}
          <Button onClick={handleNext}>{step === 6 ? 'Calculate Result' : 'Next Step'}</Button>
        </div>
      </Card>
    </div>
  );
};

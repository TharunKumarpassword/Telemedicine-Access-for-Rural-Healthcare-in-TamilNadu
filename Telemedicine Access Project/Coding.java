import java.util.*;
class solution{
    public static void main(String[] args){
        int k=0;
        for(int i=0;i<nums.length;i++){
            if(nums[i]!=nums[k]){
                k++;
                nums[k]=nums[i];
            }
        }
        system.out.println(Arrays.toString(nums));
    }
}

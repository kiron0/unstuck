#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<int> power(n), hourly(n);
    for (int& price : power) cin >> price;
    for (int& price : hourly) cin >> price;
    deque<int> line;
    long long sum = 0;
    int left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        while (!line.empty() && power[line.back()] <= power[right]) line.pop_back();
        line.push_back(right);
        sum += hourly[right];
        while (left <= right && power[line.front()] + (right - left + 1) * sum > budget) {
            if (line.front() == left) line.pop_front();
            sum -= hourly[left++];
        }
        best = max(best, right - left + 1);
    }
    cout << best << "\n";
}

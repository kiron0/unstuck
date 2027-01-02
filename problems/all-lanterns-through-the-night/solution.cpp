#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, sum = 0;
    cin >> n >> m;
    vector<long long> batteries(m);
    for (long long& battery : batteries) {
        cin >> battery;
        sum += battery;
    }
    long long low = 0, high = sum / n;
    while (low < high) {
        long long middle = (low + high + 1) / 2, usable = 0;
        for (long long battery : batteries) usable += min(battery, middle);
        if (usable / n >= middle) {
            low = middle;
        } else {
            high = middle - 1;
        }
    }
    cout << low << "\n";
}

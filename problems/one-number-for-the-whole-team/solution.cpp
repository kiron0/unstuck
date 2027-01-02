#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, k;
    cin >> n >> k;
    vector<long long> players(n);
    for (long long& player : players) cin >> player;
    long long equal = 0, smaller = -1;
    for (int place = 33; place >= 0; place--) {
        long long ones = 0;
        for (long long player : players) ones += player >> place & 1;
        long long zero = ones << place, one = (n - ones) << place;
        if (smaller >= 0) smaller += max(one, zero);
        if (k >> place & 1) {
            smaller = max(smaller, equal + zero);
            equal += one;
        } else {
            equal += zero;
        }
    }
    cout << max(equal, smaller) << "\n";
}

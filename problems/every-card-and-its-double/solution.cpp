#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> left;
    vector<long long> numbers;
    for (int i = 0; i < n; i++) {
        long long card;
        cin >> card;
        if (left[card]++ == 0) numbers.push_back(card);
    }
    sort(numbers.begin(), numbers.end(), [](long long a, long long b) { return llabs(a) < llabs(b); });
    int total = 0;
    for (long long number : numbers) {
        if (number == 0) {
            total += left[0] / 2;
            continue;
        }
        auto partner = left.find(2 * number);
        if (partner == left.end()) continue;
        int pairs = min(left[number], partner->second);
        partner->second -= pairs;
        total += pairs;
    }
    cout << total << "\n";
}

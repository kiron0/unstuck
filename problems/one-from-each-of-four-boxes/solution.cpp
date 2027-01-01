#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<long long> read_sums(int n) {
    vector<long long> first(n), second(n), sums;
    for (long long& value : first) cin >> value;
    for (long long& value : second) cin >> value;
    sums.reserve((size_t)n * n);
    for (long long a : first) {
        for (long long b : second) sums.push_back(a + b);
    }
    sort(sums.begin(), sums.end());
    return sums;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<long long> left = read_sums(n), right = read_sums(n);

    long long ways = 0;
    size_t i = 0;
    int j = right.size() - 1;
    while (i < left.size() && j >= 0) {
        long long sum = left[i] + right[j];
        if (sum < s) {
            i++;
        } else if (sum > s) {
            j--;
        } else {
            long long a = left[i], b = right[j], many = 0, more = 0;
            while (i < left.size() && left[i] == a) i++, many++;
            while (j >= 0 && right[j] == b) j--, more++;
            ways += many * more;
        }
    }
    cout << ways << "\n";
}
